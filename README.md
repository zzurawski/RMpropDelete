# RMpropDelete
a program that can delete Properties utilizing the API but breaking the sequence up to run as background process

## Functionality
this program will pull a property list (dropdown, multi-selection) for users to mark as up for deletion. Then, the program will function using DELETE method on Properties endpoint from the RM-API. Instead of utilizing a full list and deleting in one swoop, the program will go one-by-one through Properties automatically. This will solve any issues with deleting all properties and erroring on one. Errors will mark in markdown or txt file for later viewing and continue to the next id until there are none left.
