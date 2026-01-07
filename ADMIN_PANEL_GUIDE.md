# Coffee Shop Admin Panel - Complete Guide

## Overview

The admin panel provides complete content management for the coffee shop application. You can manage all products, categories, stories, heroblocks, tabs, and orders through an intuitive web interface.

## Features

### ✅ Complete CRUD Operations

All entities support full Create, Read, Update, and Delete operations:

1. **Products** - Manage coffee shop products with:
   - Basic info (name, description in Russian and Armenian)
   - Pricing and categories
   - Multiple sizes with price differences
   - Nutritional information (caffeine, calories, proteins, fats, carbs)
   - Composition (ingredients list)
   - Stock management
   - Featured product flag
   - Active/inactive status

2. **Categories** - Organize products by category:
   - Name (Russian and Armenian)
   - Icon (emoji or text)
   - Display order

3. **Stories** - Create promotional stories:
   - Title and image
   - Optional link URL
   - Display order
   - Active/inactive status

4. **Heroblocks** - Manage hero banners:
   - Title and description
   - Image URL
   - Link types: None, Category, Product, or URL
   - Link target selection
   - Display order
   - Active/inactive status

5. **Tabs** - Control category tabs:
   - Label
   - Category association (or "All Products")
   - Display order
   - Active/inactive status

6. **Orders** - View and manage orders:
   - Order status updates
   - View order details
   - Track payment status

## How to Use

### Accessing the Admin Panel

1. Navigate to the admin panel URL (typically `http://localhost:5173` or your deployed URL)
2. Sign in with your admin credentials
3. If you don't have an account, create one in Supabase first (see `HOW_TO_SIGN_IN.md`)

### Creating Content

1. Click the **"+ Add [Entity]"** button on any page
2. Fill in the required fields (marked with *)
3. Click **"Create [Entity]"** to save

### Editing Content

1. Click the **"Edit"** button next to any item
2. Modify the fields as needed
3. Click **"Update [Entity]"** to save changes

### Deleting Content

1. Click the **"Delete"** button next to any item
2. Confirm the deletion
3. The item will be permanently removed

## Product Management Details

### Sizes
- Add multiple sizes (e.g., S, M, L)
- Each size can have:
  - Label (e.g., "M")
  - Volume (e.g., "350 мл")
  - Price (in rubles)
  - Price difference from base price

### Nutritional Information
- Caffeine (mg)
- Calories (kcal)
- Proteins (g)
- Fats (g)
- Carbs (g)

### Composition
- Enter ingredients as comma-separated values
- Example: "Молоко коровье, Эспрессо, Сахар"

## Heroblock Management

### Link Types
- **None**: No link
- **Category**: Links to a category (changes tab when clicked)
- **Product**: Links to a specific product
- **URL**: Links to an external URL

When a heroblock is linked to a category, it will automatically show when that category tab is selected in the mobile app.

## Tab Management

- Create tabs that filter products by category
- Leave category empty for "All Products" tab
- Set display order to control tab sequence
- Use active/inactive to show/hide tabs

## Best Practices

1. **Images**: Use high-quality images from Unsplash or your own image hosting
   - Product images: 800x800px recommended
   - Story images: 800x1200px (portrait)
   - Heroblock images: 1200x600px (landscape)

2. **Display Order**: Use sequential numbers (0, 1, 2, 3...) for proper ordering

3. **Active Status**: Keep content active to show in the app, inactive to hide without deleting

4. **Featured Products**: Mark popular or new products as featured to highlight them

5. **Stock Management**: Leave stock quantity empty for unlimited stock, or set a number to track inventory

## Troubleshooting

### Can't create/edit content
- Check that you're signed in as an admin user
- Verify Supabase RLS policies allow admin access
- Check browser console for errors

### Images not showing
- Verify image URLs are accessible
- Check that URLs use HTTPS
- Ensure images are publicly accessible

### Changes not appearing in app
- The app caches data - refresh the app
- Check that items are marked as "Active"
- Verify display_order is set correctly

## Security Notes

- Only authenticated admin users can access the panel
- All operations are logged in Supabase
- RLS policies protect data integrity
- Always sign out when done

