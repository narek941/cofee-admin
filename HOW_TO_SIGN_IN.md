# How to Sign In to Admin Panel

## Option 1: Create User via Supabase Dashboard (Recommended)

1. Go to your Supabase Dashboard:
   - URL: https://supabase.com/dashboard/project/yilqzjmgedlbfljlyaok
   - Navigate to: **Authentication** > **Users**

2. Click **"Add user"** or **"Create new user"**

3. Fill in:
   - **Email**: Your admin email (e.g., `admin@coffeeshop.com`)
   - **Password**: A secure password
   - **Auto Confirm User**: ✅ Check this box (so you don't need email confirmation)

4. Click **"Create user"**

5. Now go back to the admin panel login page:
   - URL: http://localhost:5173/login
   - Enter the email and password you just created
   - Click **"Sign In"**

## Option 2: Create User via SQL (Advanced)

If you prefer using SQL, you can run this in Supabase SQL Editor:

```sql
-- This will create a user directly (requires Supabase admin access)
-- Note: This is for development only
INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'admin@coffeeshop.com',
  crypt('your_password_here', gen_salt('bf')),
  now(),
  now(),
  now()
);
```

**Note**: The SQL method is more complex. Use Option 1 instead.

## Option 3: Add Sign Up to Admin Panel

If you want to add a sign-up feature to the admin panel, I can add that for you. Just let me know!

## Troubleshooting

### "Invalid login credentials"
- Make sure the user exists in Supabase Dashboard > Authentication > Users
- Check that the email and password are correct
- Verify the user is confirmed (check "Auto Confirm User" when creating)

### "Email not confirmed"
- Go to Supabase Dashboard > Authentication > Users
- Find your user and click on it
- Click "Confirm email" or check "Auto Confirm User" when creating

### Can't access Supabase Dashboard?
- Make sure you're logged into your Supabase account
- The project URL is: https://supabase.com/dashboard/project/yilqzjmgedlbfljlyaok

