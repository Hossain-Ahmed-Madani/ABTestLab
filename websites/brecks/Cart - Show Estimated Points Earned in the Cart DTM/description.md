Site: https://www.brecks.com/ 

Hypothesis: We believe that showing the estimated Bloom Rewards points on the cart total will carry the points message past the PDP and remind shoppers of the extra value in their order. Seeing what the order earns should reinforce that value and encourage more shoppers to check out. As a result, we expect more checkout entrances and transactions.

Test Shell in Testing Platform: https://app.convert.com/accounts/100412411/projects/100413762/experiences/1004222250/summary

Control: https://www.brecks.com/cart?_conv_eforce=1004222250.1004520606&utm_campaign=qa007
Variation: https://www.brecks.com/cart?_conv_eforce=1004222250.1004520607&utm_campaign=qa007

Audience: All Audience

Primary Goal: ✅ Transactions

Secondary Goals: 
✅ Checkout Entrances
⚠️ Account Signups/Sign-in: trigger when users successfully login. pending investigation (see note below)

Standard Goals: 

URL Targeting: /cart and cart flyout (JS trigger)

QA URLs: 
https://www.brecks.com/cart
Cart flyout: add any product to cart to trigger it

QA Scenario: 
Ensure the estimated points equal the subtotal * 5, rounded to the nearest whole number (e.g., 564.9 = 565 points, 483.2 = 483 points), and match between the cart page and cart flyout.
Ensure the points update when items are added, removed or changed in quantity, and the message still shows (only once) after the update and after closing and reopening the flyout.
Not logged in: ensure “Join today” goes to the account creation page and “sign in” goes to the login page.
Logged in: ensure only the points line shows, without the “Join today” / “sign in” line. Check this on both the cart page and cart flyout.

Launch % of Traffic: 100%

Variation Design Details:
Add the estimated points message in the cart and cart flyout. See the position, copy and mockups below.
Calculation: subtotal * 5 = loyalty points (round to the nearest whole number). 
E.g., Subtotal = $112.98 * 5 = 564.9 → 565 points
E.g., Subtotal = $96.64 * 5 = 483.2 → 483 points
The total updates as items are added, removed or changed in quantity.

Variation Design Mockup: 
Assets
Login Link: https://www.brecks.com/account/login
Account Creation URL: https://www.brecks.com/account/register

Copy:
Not logged in (two lines): Earn an estimated # points on this order. / Join today for 200 bonus points, or sign in.
Logged in: Earn an estimated {#} points today with your order 

⚠️ Things to check:
I can’t find any cookie or storage information that indicates whether users are logged in. Could you look into whether there’s another way to determine this? If not, please check the login icon as an alternative. 
The goal account login/signup may depend on how this works. 
Users can also log in with Shopify Shop. The login module appears when user enter their email into the login fields. 
If it says "log in," the user isn't signed in. 

If it says "Account," the user isn't signed in. 

https://www.figma.com/design/9JhvESiGmUH7UEXd0rEUDe/Gardens-Alive-?node-id=10700-16643&t=nRNikqSyIa9zn5tU