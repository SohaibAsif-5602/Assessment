<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'customer_name'          => ['required', 'string', 'max:255'],
            'customer_email'         => ['required', 'email', 'max:255'],
            'customer_phone'         => ['nullable', 'string', 'max:30'],
            'shipping_address'       => ['required', 'string', 'max:1000'],
            'notes'                  => ['nullable', 'string', 'max:1000'],
            'items'                  => ['required', 'array', 'min:1'],
            'items.*.product_id'     => ['required', 'integer', 'exists:products,id'],
            'items.*.quantity'       => ['required', 'integer', 'min:1', 'max:100'],
        ];
    }

    public function messages(): array
    {
        return [
            'items.required'            => 'Your cart is empty.',
            'items.min'                 => 'At least one item is required.',
            'items.*.product_id.exists' => 'One or more selected products are invalid.',
        ];
    }
}
