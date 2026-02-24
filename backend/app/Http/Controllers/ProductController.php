<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ProductController extends Controller
{
    /**
     * Paginated product listing with optional search + category filter.
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = Product::query();

        if ($request->filled('search')) {
            $query->search($request->input('search'));
        }

        if ($request->filled('category')) {
            $query->byCategory($request->input('category'));
        }

        return ProductResource::collection($query->latest()->paginate(12));
    }

    /**
     * Single product detail.
     */
    public function show(Product $product): ProductResource
    {
        return new ProductResource($product);
    }
}
