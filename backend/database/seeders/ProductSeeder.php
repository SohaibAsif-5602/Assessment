<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name'        => 'Wireless Noise-Cancelling Headphones',
                'description' => 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio.',
                'price'       => 149.99,
                'stock'       => 25,
                'image_url'   => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
                'category'    => 'Electronics',
            ],
            [
                'name'        => 'Mechanical Gaming Keyboard',
                'description' => 'Compact TKL mechanical keyboard with RGB backlighting, tactile switches, and programmable macros.',
                'price'       => 89.99,
                'stock'       => 40,
                'image_url'   => 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600',
                'category'    => 'Electronics',
            ],
            [
                'name'        => 'Ergonomic Office Chair',
                'description' => 'Fully adjustable ergonomic chair with lumbar support, breathable mesh back, and 4D armrests.',
                'price'       => 299.99,
                'stock'       => 10,
                'image_url'   => 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600',
                'category'    => 'Furniture',
            ],
            [
                'name'        => 'Stainless Steel Water Bottle',
                'description' => 'Double-wall insulated 32oz bottle. Keeps drinks cold 24 hours or hot 12 hours.',
                'price'       => 34.99,
                'stock'       => 100,
                'image_url'   => 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
                'category'    => 'Kitchen',
            ],
            [
                'name'        => 'USB-C Hub 7-in-1',
                'description' => 'Compact USB-C hub with 4K HDMI, 3× USB 3.0, SD card reader, and 100W Power Delivery.',
                'price'       => 49.99,
                'stock'       => 60,
                'image_url'   => 'https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=600',
                'category'    => 'Electronics',
            ],
            [
                'name'        => 'Running Shoes – Men\'s',
                'description' => 'Lightweight trail running shoes with responsive cushioning and durable rubber outsole.',
                'price'       => 119.99,
                'stock'       => 30,
                'image_url'   => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
                'category'    => 'Footwear',
            ],
            [
                'name'        => 'Bamboo Cutting Board Set',
                'description' => 'Set of 3 eco-friendly bamboo cutting boards with juice groove. Dishwasher safe.',
                'price'       => 29.99,
                'stock'       => 75,
                'image_url'   => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600',
                'category'    => 'Kitchen',
            ],
            [
                'name'        => '4K Webcam with Ring Light',
                'description' => 'Ultra HD 4K webcam with built-in ring light, autofocus, and noise-cancelling microphone.',
                'price'       => 79.99,
                'stock'       => 20,
                'image_url'   => 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=600',
                'category'    => 'Electronics',
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
