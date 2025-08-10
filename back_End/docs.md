Task 1 - LOGIN/LOGOUT
1. Create admin user
2. When he login using his id and password then only, he should be able to access , other functionality we will be doing next
3. When he logout his session will be over
4. Manage session using login/logout in all pages
5. If admin is ideal for more than 20 minutes then he should be automatically logged out
Phase 2Task 2 - MENU
Create below structure in your menu (side bar)
❑ Rides
➢ Create Ride
➢ Confirmed Rides
➢ Ride History
❑ Users
❑ Drivers
➢ List
➢ Running request
❑ Pricing
➢ Country
➢ City
➢ Vehicle type
➢ Vehicle Pricing
❑ Settings
Phase 2Task 3 - Vehicle Type
1. Create new from to add vehicle type like sedan, SUV etc.
2. Enter name and icon of vehicle you want to add. Icon should have size validation and Name shouldn’t be empty
3. Once a vehicle type is added, the vehicle type list should be displayed in a grid view below the form.
4. You should be able to edit added vehicle details.
Phase 2Task 4 - COUNTRY
1. Use Rest countries api to add country https://restcountries.com
2. To add country open popup(modal) when user click on add country button
3. Once you input the name of the country, other details such as the currency , country code, and country calling code will be
automatically filled
4. Please add a validation to ensure that duplicate entries for countries are not allowed.
5. Editing and deleting countries is not permitted .
6. With country you should store associated details like time zone, currency, country code, flag symbol etc.
7. After adding a new country, the list of countries should be displayed in a grid view.
8. User should be able to search from added country based on name filter
Phase 2Task 5 - CITY
• CREATE ZONE INSIDE COUNTRY
1. Add a dropdown menu that contains only the countries that are stored in the database
2. Now that you learned how to create zone so create zone inside country
3. This zone will act as my city or area of that country
4. Implement Google Autocomplete for the input field where users can enter the city name
5. Include a validation to prevent the entry of duplicate city names
6. Ensure that the zone field is editable, while the country field remains uneditable.
7. When selecting a country from the dropdown menu, any previously added cities (zones) that belong to that specific
country should be displayed.HOW PRICING WORKS
• Minimum Fare : The minimum fare for an ride is used to ensure that drivers receive a reasonable payment for their time
and effort. In some cases, the minimum fare may also be used to discourage riders from taking short trips that are not cost-
effective for drivers. This helps to ensure that drivers are compensated fairly for their time and effort and helps to
encourage them to accept more rides.
• Base Price : The base price is a predetermined amount that a rider is charged as soon as the ride starts. This is a fixed
amount that is set by admin and varies by city and location.
• Base Price Distance: The base price distance is a predetermined distance that user can travel with base price. For example if
admin set base price 2 and base distance 5 km for starting 5 km or less than that, it will cost you $2.
• Unit Distance Price: The unit distance price is the amount that a rider is charged for each mile or kilometer traveled after
base price distance.
• Unit time Price: The unit time price is the amount that a rider is charged for each minute that they spend in the vehicle
during a ride.
• Driver Profit: The driver profit is the amount of money that a driver earns from their gross earnings.HOW PRICING WORKS
Example-2
predefined values
Example-1
Example-3
Phase 2Task 6 - VEHICLE PRICING
1. Now that you have vehicle type and country/zone (city)
then lets associate them
2. Per city you can add different vehicle type so select country
from dropdown from previously added list
3. Once you select country, in next dropdown it should show
me list of area (zones) created in that country and I should
be able to select one
4. For each vehicle type which you created for each country
you should be able to set pricing
5. There can be multiple type of pricing (i.e. At a time, one or
more types of pricing may be used)
1. Time price
2. Distance price
3. Min price
4. Driver profit
Phase 2Task 7 - Settings
1. Set the seconds for the driver to accept the request by providing a selection drop-down menu with options of 10, 20, 30,
45, 60, 90, and 120 seconds in duration
2. Set how many stop user can add between both location. ( 1 to 5 )
Phase 2Task 8 - USER
1. Add user details WITHOUT PAGE REFRESH in user table of Mongo DB :
User profile , User name, User email, User phone with country code (country selection option).
2. Validation for email, phone number, empty fields and duplication fields
3. Display user details in table once added
4. Delete particular user detail without page refresh
5. Search detail :
Admin can search by Id, name, phone number, email.
6. Sort detail based on selected column
7. Implement searching, sorting, and pagination exclusively on the server-side
8. Admin can edit user information.
9. For a simplicity you can put dropdown menu and give edit and delete button inside it so using it admin can delete or edit
user information .
10. Add a Cards button to the dropdown menu too. So When the user clicks on it, a modal will open, displaying all cards
previously added by the user. The user can add a new card or delete an existing one and set a default card from the
list(Stripe implementation).
Phase 2Task 9 - DRIVER - LIST
1. Add driver details WITHOUT PAGE REFRESH in user table of Mongo DB :
Profile , Name, Email, Phone with country code (country selection option), city selection .
2. Validation for email, phone number, empty fields and duplication fields
3. Display driver details in table once added
4. Add toggle button so using that admin can approve or decline driver. ( Approve driver can be declined and decline can be
approved )
5. Search detail :
Admin can search by Id, name, phone number, email.
6. Sort detail based on selected column
7. Implement searching, sorting, and pagination exclusively on the server-side
8. Admin can edit driver information.
9. Admin can assign service type to driver. Which you created in previous task. So that is link with driver.( To assign service
type open popup(modal) when admin click on add service type button)
10. Admin can remove service type after assign or change service type.
11. For a simplicity you can put dropdown menu and give edit ,delete and assign vehicle button inside it so using it admin can
delete or edit driver information or assign service.
Phase 2Task 10 - SOCKET.IO
1. Learn what is it
2. All status of request and action ( accepted , cancelled , change driver etc. ) handle by Socket (For more information about
the status, please refer to the next slides.)Task 11 - RIDES -> CREATE REQUEST
On this page we will book request with below data.
1. At first, only the phone number field is enabled, while the other fields are disabled. User details are retrieved
based on the phone number. If the user does not exist, an error message is displayed. Otherwise, move further.
2. We provide two radio buttons for payment options: cash and card. If the user selects cash, no action is taken. If the
user selects card, the payment amount will be deducted when the trip ends.
3. Ride details such as the pickup location and drop-off location can be added. Additionally, users can add multiple
stops between the pickup and drop-off locations. The number of stops that can be added is determined by the
admin and can be set in the settings.
4. The pickup location, drop-off location, and pins for multiple stops will be displayed on map only after the user has
added them
5. Show Estimate time and distance
6. Show service type list from pickup location with estimate fare.
7. The user has the option to book a ride either immediately ('NOW') or for a later time ('SCHEDULE') (show date and
time picker for schedule )
8. Book ride button, check all validation and book trip with all details.
Phase 2Task 12 - RIDES -> CONFIRMED RIDES
On this page, we will show all booked requests by the user for the admin
1.
In the list , we have to show details such as request id, user name, user id, pick up time, pick up
address drop off
address, service type, option for assigning driver if not found, and cancel option.
2. Admin can cancel the ride before accepted. Give the Cancel button. If the ride is accepted, then we will show a
status of a request.
•Accepted
•Arrived
•Picked
•Started
•Completed
3. Click on the request we will show details information on the same page. ( all addresses, estimate distance and
time, fare, status with time, user details with profile, create time and schedule time if schedule request )
4. We can display an 'Assign' button on the row of the request table. (Follow the instructions provided in the next
slide when the admin clicks on the 'assign' button)
5. Admin can filter requests using status, filter by vehicle, search by username, phone number, request-id, and from
date .
6. If the driver accepts the request, display the driver's name instead of the Assign button.
Phase 2Task 13 - RIDES -> CONFIRMED RIDES -> Assign Dialog
When we click on the ASSIGN button of the request table we will do the below thing in Dialog.
1. Display trip details on a dialog box, including all locations added by the user, booking time or scheduled time.
Additionally, show a list of available drivers with their ID, name, phone number, and email address.
2. On the dialog box, we will display two buttons: Assign Selected Driver and Assign Nearest Driver
1. The admin can select a driver from the list and click on the Assign Selected Driver button, which will send the
request to the selected driver
2. When the Assign Nearest Driver button is clicked, the request will be sent to the any available driver.
3. After the request has been assigned to a driver, there will be a predetermine duration window for the driver to
accept the request (the admin can set the duration for the driver to accept in the Settings).
4. The nearest driver who meets the specified criteria will receive the ride request
1. Driver approved
2. Driver have same vehicle
3. Driver do not have any request running
Phase 2Task 14 - DRIVER -> Running request
We will show all assign request here (Use here socket.io)
1. Display all assigned ride requests, and when a request is clicked, show its details and information.
2. From here, the driver (admin) can either accept or reject the ride request
3. We will also display a timer for accepting the ride request.
4. If a driver cancels a request and you select the Assign Selected Driver option, the request will be cancelled entirely.
However, if you choose the Assign Nearest Driver option, the request will be reassigned to another driver and will
not be offered to the same driver again
Phase 2Task 15 - CRONE TO HANDLE TIMEOUT
1. If the driver does not accept or reject the request within the set time, the request will time out. The user will be notified
that no driver is available, and the Reassign button will be displayed on CONFIRMED RIDES Table.(Use here socket.io)
2. If the first driver rejects the request or the request times out after being automatically sent to any available driver, the
request will automatically send to the any available driver through a cron job. This process will continue until all the any
available drivers receive the request.
3. When the user clicks on the Reassign button, the same process will be followed as when assigning a driver.
Phase 2Task 16 - PUSH NOTIFICATION
1. When driver is not found admin should be notified using browser push with sound
2. Make counter on top whenever such notification come counter should increase
3. When admin take action and driver again found counter should decrease
4. Also learn how to send push notification in android and ios app, Both have different ways of sending it.
Phase 2Task 17- APIS & POSTMAN
Till now you created request and assigned to driver. Further steps are1. Learn what is it
1. Driver started moving to user2. For rest of the task, you need to prepare
2. Driver arrivedAPIs which will be
3. Driver started tripconsumed by app developers
4. Driver ended trip3. Create API for all mentioned status shown
5. Invoice4. You can set flag or counter however you
1. It will consider distance between start trip and end trip
2. And apply pricing which we have set in task 9
prefer to set each status
5. Taste your API using Postman tool
6. Feedback
Phase 2Task 18 - SHOW RIDE HISTORY
1. You should be able to see all cancelled and completed trips in a single table format
2. Provide various filter options such as trip status, date range, pickup location, drop-off location, and so on. Also, provide a
search bar to search for specific trips by keywords. Additionally, allow users to export the trip history in a downloadable
format, such as CSV
3. When a ride is clicked, the request details information, map, and travel path should be displayed using polyline (google
maps).
Phase 2Task 7 - Settings(Continue)
1. Stripe settings
2. Email settings
3. SMS settingsTask 19 - STRIPE PAYMENT GATEWAY
1. Create account in stripe. It is free. Make sure you select country as US as few features are not available in India
2. Add card in user database you created using stripe payment gateway
3. Deduct money from card on end trip using stripe payment gateway from user’s added card and should be credited to
admin’s bank account
4. Add bank account in driver using stripe
5. Transfer money to driver bank
6. Take stripe key from setting, admin will set there
Phase 2Task 20 - EMAIL SETUP USING NODEMAILER
1. Learn how to do it
2. For certain event user/driver should be able to receive emails
3. We will send email from server as it is free
4. Few email action
1. Welcome email on registration
2. Invoice email on end trip
3. If you search uber invoice email on internet you will get idea how you should design it
5. Email configuration data set on Setting
Phase 2Task 21 - SMS SETUP USING Twilio
1. Learn how to do it
2. For certain event user/driver should be able to receive SMS
3. We will send SMS from server
4. Few SMS action
1. Driver accepted request
2. Driver stared request
3. Driver completed request
4. Request payment paid
5. SMS configuration data set on Setting


