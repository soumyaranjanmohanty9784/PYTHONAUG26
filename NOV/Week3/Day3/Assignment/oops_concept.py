# Question 1 – Book Details

# class Book:
#     def __init__(self,bookName,authorName,price):
#         self.bookName = bookName
#         self.authorName = authorName
#         self.price = price


#     def display_deatails(self):
#         print("Book Name :", self.bookName)
#         print("Author Name :", self.authorName)
#         print("Book Price :",self.price)

# b1 = Book("Chhamana Athaguntha","Fakirmohan Senapati",250)

# b1.display_deatails()


# 2.Create a Rectangle class with length and width.

# class Rectangle:
#     def __init__(self,length,width):
#         self.length = length
#         self.width = width
#     def area(self):
#         print("The Area of Rectangle is ",self.length * self.width)

#     def perimeter(self):
#         print("The Area of Perimeter is ",2*(self.length + self.width))


# rect = Rectangle(5,6)

# rect.area()
# rect.perimeter()


# 3.Create a MovieTicket class with movie name and ticket price.

# class MovieTicket:
#     def __init__(self,movie_name,ticket_price):
#         self.movie_name = movie_name
#         self.ticket_price = ticket_price

#     def display_details(self):
#         print("Movie Name :",self.movie_name)
#         print("Ticket Price :",self.ticket_price)

#     def calculate_total(self,quantity):
#         total_price = self.ticket_price*quantity
#         print("No of totals :",quantity)
#         print("Total Amount :",total_price)

# movie = MovieTicket("Puspa",149)

# movie.display_details()
# movie.calculate_total(5)


# 4.Create an ElectricityBill class with customer name and units consumed.

# class ElectricityBill:
#     def __init__(self, customer_name, units):
#         self.customer_name = customer_name
#         self.units = units

#     def calculate_bill(self):
#         bill = self.units * 5
#         print("Customer Name:", self.customer_name)
#         print("Units Consumed:", self.units)
#         print("Electricity Bill: ₹", bill)


# customer1 = ElectricityBill("Soumyaranjan", 150)

# customer1.calculate_bill()


# 5. Create a ShoppingCart class with product name, price, and quantity

class ShoppingCart:
    def __init__(self,ProductName,price,quantity):
        self.ProductName = ProductName
        self.price = price
        self.quantity = quantity

    def product_details(self):
        print("Product Name : ",self.ProductName)
        print("Price : ",self.price)
        print("Quantity : ",self.quantity)

    def calculate_price(self):
        total = self.price * self.quantity
        print("Total Price :",total)

        if total > 5000:
            discount = total * 10/100
            finalPrice = total - discount
            print("Discount : ",discount)
            print("Final Price : ",finalPrice)

        else :
            print("No discount Applied")
            print("Final Price : ",total)


p1 = ShoppingCart("Tshirt",599,5)
p1.product_details()
p1.calculate_price()



