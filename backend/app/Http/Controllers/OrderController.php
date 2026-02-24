<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreOrderRequest;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class OrderController extends Controller
{
    /**
     * Place a new order.
     *
     * Validates stock for every cart item, then wraps order + item creation
     * and stock decrement in a single DB transaction.
     */
    public function store(StoreOrderRequest $request): JsonResponse
    {
        $data       = $request->validated();
        $productIds = collect($data['items'])->pluck('product_id');
        $products   = Product::whereIn('id', $productIds)->get()->keyBy('id');

        // Stock check
        foreach ($data['items'] as $item) {
            $product = $products->get($item['product_id']);

            if (! $product) {
                throw ValidationException::withMessages([
                    'items' => "Product ID {$item['product_id']} not found.",
                ]);
            }

            if ($product->stock < $item['quantity']) {
                throw ValidationException::withMessages([
                    'items' => "Insufficient stock for \"{$product->name}\". Available: {$product->stock}.",
                ]);
            }
        }

        $order = DB::transaction(function () use ($data, $products) {
            $totalAmount = 0;
            $orderItems  = [];

            foreach ($data['items'] as $item) {
                $product   = $products->get($item['product_id']);
                $unitPrice = (float) $product->price;
                $subtotal  = $unitPrice * $item['quantity'];
                $totalAmount += $subtotal;

                $orderItems[] = [
                    'product_id' => $product->id,
                    'quantity'   => $item['quantity'],
                    'unit_price' => $unitPrice,
                    'subtotal'   => $subtotal,
                ];

                $product->decrement('stock', $item['quantity']);
            }

            $order = Order::create([
                'customer_name'    => $data['customer_name'],
                'customer_email'   => $data['customer_email'],
                'customer_phone'   => $data['customer_phone'] ?? null,
                'shipping_address' => $data['shipping_address'],
                'total_amount'     => $totalAmount,
                'status'           => 'pending',
                'notes'            => $data['notes'] ?? null,
            ]);

            $order->items()->createMany($orderItems);

            return $order;
        });

        return (new OrderResource($order->load('items.product')))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Return a single order with line-items and products.
     */
    public function show(Order $order): OrderResource
    {
        return new OrderResource($order->load('items.product'));
    }
}
