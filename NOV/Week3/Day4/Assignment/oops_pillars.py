# 1. Encapsulation – Product Management
# Create a Product class with a private price attribute.
# Create methods to update and display the price.

# class Product:
#     def __init__(self,price):
#         self.__price = price

#     def updated_price(self,new_price):
#         self.__price = new_price

#     def display_price(self):
#         print("Product Price : ",self.__price)


# p1 = Product(500)
# p1.display_price()
# p1.updated_price(900)
# p1.display_price()

# 2. Single Inheritance – Library
# Create a `Library` parent class with a `library_info()` method.
# Create a `BookSection` child class with its own `display_books()` method.

# class Library:
#     def library_info(self):
#         print("Welcome to Qlith Library")
#         print("Library Timing : 9:00 AM - 5:00 PM ")

# class BookSection(Library):
#     def display_books(self):
#         print("Available Books:")
#         print("Java")
#         print("Python")
#         print("Html")
#         print("Css")

# b1 = BookSection()
# b1.library_info()
# b1.display_books()


# 3. Multiple Inheritance – Smart Home
# Create two parent classes, `Light` and `Fan`.
# Create a child class `SmartHome` that inherits from both.

# class Light:
#     def light_on(self):
#         print("Light is ON")
#         pass

# class Fan:
#     def fan_on(self):
#         print("Fan is ON")

# class SmartHome(Light, Fan):
#     def smart_home(self):
#         print("Smart Home is Ready")

# s1 = SmartHome()
# s1.light_on()
# s1.fan_on()
# s1.smart_home()

# 4. Multilevel Inheritance – Education
# Create three classes: `Education`, `School`, and `OnlineSchool`.
# Implement multilevel inheritance and call all inherited methods.

# class Education:
#     def education(self):
#         print("This is Education")
# class School(Education):
#     def school(self):
#         print("This is School")
# class OnlineSchool(School):
#     def online_school(self):
#         print("This is Online Class")

# e1 = OnlineSchool()
# e1.education()
# e1.school()
# e1.online_school()

# 5. Hierarchical Inheritance – Vehicles
# Create a parent class `Vehicle` and child classes `Car`, `Bus`, and `Bike`.
# Each child should have its own method.

# class Vehicle:
#     def vehicle(self):
#         print("This is a Vehicles")

# class Car(Vehicle):
#     def car(self):
#         print("This is Honda Car")

# class BUS(Vehicle):
#     def bus(self):
#         print("This is TATA Bus")

# class Bike(Vehicle):
#     def bike(self):
#         print("This is Hero Bike")


# v1 = Car()
# v1.vehicle()
# v1.car()


# v2 = BUS()
# v2.vehicle()
# v2.bus()

# v3 = Bike()
# v3.vehicle()
# v3.bike()

# 6. Hybrid Inheritance – Smart Devices
# Create a parent class `Device`, two child classes `Computer` and `Television`, and a final class `SmartDevice` inheriting from both.

# class Device:
#     def device(self):
#         print("This is Device")

# class Computer(Device):
#     def computer(self):
#         print("This is Computer")

# class Television(Device):
#     def telivision(self):
#         print("This is Telivision")

# class SmartDevice(Computer,Television):
#     def smart_device(self):
#         print("This is the Smart Device")

# b1 = SmartDevice()
# b1.device()
# b1.computer()
# b1.telivision()
# b1.smart_device()

# 7. Polymorphism – Notification System
# Create `EmailNotification`, `SMSNotification`, and `PushNotification` classes.
# Each class should have a `send()` method with different messages.

# class EmailNotification:
#     def send(self):
#         print("Sending Email Notification")

# class SMSNotification:
#     def send(self):
#         print("Sending SMS Notification")

# class PushNotification:
#     def send(self):
#         print("Sending Push Notification")


# e1 = EmailNotification()
# e1.send()
# s1 = SMSNotification()
# s1.send()
# p1 = PushNotification()
# p1.send()


# 8. Abstraction – Online Booking
# Create an abstract class `Booking` with an abstract method `confirm_booking()`.
# Implement it in `HotelBooking` and `FlightBooking`.

from abc import ABC, abstractmethod


class Booking(ABC):

    @abstractmethod
    def confirm_booking(self):
        pass


class HotelBooking(Booking):
    def confirm_booking(self):
        print("Hotel Booking Confirmed")


class FlightBooking(Booking):
    def confirm_booking(self):
        print("Flight Booking Confirmed")


h1 = HotelBooking()
f1 = FlightBooking()

h1.confirm_booking()
f1.confirm_booking()

