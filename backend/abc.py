# def even_or_odd(n):
#     if(n % 2 ==0):
#         print("EVEN")
#     else:
#         print("ODD")
# even_or_odd(6)

# def fact(n):
#     if n == 0 or n == 1:    
#         return 1
#     return fact(n-1) * n
# print(fact(5))

# class SmartDevice:
#     def __init__(self, brand):
#         self.brand = brand
#         self._battery_level = 100

# class SmartPhone(SmartDevice):
#     def drain_battery(self):
#         self._battery_level -= 20
#         print(f"Battery Dropped to : {self._battery_level}%")

# phone = SmartPhone("Samsung")
# phone.drain_battery()
# print(phone._battery_level)  # This will raise an AttributeError

# class Account:
#     def __init__(self, balance):
#         self.__balance = balance

#     @property
#     def balance(self):
#         """Getter method to view the balance safely."""
#         return self.__balance

#     @balance.setter
#     def balance(self, amount):
#         """Setter method with validation logic."""
#         if amount >= 0:
#             self.__balance = amount
#         else:
#             raise ValueError("Balance cannot be negative")

# user = Account(5000)
# print(user.balance)  # Output: 5000 (Accessed via getter)
# user.balance = -6000  # Updated via setter
# print(user.balance)  # Output: ValueError: Balance cannot be negative


# class Person:
#     def __init__(self, name, age):
#         self.name = name
#         self.age = age

#     def greet(self):
#         return f"Hello, my name is {self.name} and I am {self.age} years old."

# print(Person("Alice", 30).greet())  # Output: Hello, my name is Alice and I am 30 years old.

# class Person:
#     def __init__(self,first_name, last_name):
#         self.first_name = first_name
#         self.last_name = last_name
    
#     def email(self):
#         return f"{self.first_name.lower()}.{self.last_name.lower()}@example.com"

# print(Person("John", "Doe").email())  # Output:john.doe@example.com

# class Person:
#     def __init__(self, first, last):
#         self.first = first
#         self.last = last

#     @property
#     def email(self):
#         return '{}.{}@mail.com'.format(self.first, self.last)

#     @property
#     def fullname(self):
#         return '{} {}'.format(self.first,self.last)

#     @fullname.setter
#     def fullname(self, name):
#         first, last = name.split(' ')
#         self.first = first
#         self.last = last
#         return '{} {}'.format(self.first,self.last)

#     @fullname.deleter
#     def fullname(self):
#         print('Deleted Name!')
#         self.first = None
#         self.last = None

# p1 = Person("John", "Doe")
# print(p1.fullname)  # Output: JohnDoe
# p1.first = "Jane"  # Change first name
# print(p1.first)  # Output: Jane
# print(p1.email)  # Output: jane.doe@mail.com
# print(p1.fullname)  # Output: JaneDoe

# p1.fullname = "Jeny Ruby"  # Attempt to set fullname (will raise AttributeError)if setter method is not defined
# print(p1.fullname)  # Output: NewName
# print("Process of Deleting FullName")
# print(p1.fullname)  # Output: Jeny Ruby
# del p1.fullname  # Deletes the fullname and sets first and last to None
# print(p1.fullname)  # Output: None None

# age = int(input("How old are you? "))
# if(age >=13 and age <=45):
#     print("You can ride the roller coaster!")
# else:
#     print("You can't ride the roller coaster Because your age is",age,".")


# string = "YOU can't "
# print(string.lower())  # Output: you can't

# string = "YOY can't "
# print(len(string)) # Output: 10
# __________________ OR _________________________
# string = "YOY can't "
# print(string.__len__()) # Output: 10

# string = "YOU can't "
# reversed_string = string[::-1]
# print(reversed_string)  # Output: " t'nac UOY"

# name = "Dave"

# print(f"Hi {name} !") #with the use of f-string we can directly use the variable inside the string without concatenation

# for i in range(1, 10 , 2): #output: 1,3,5,7,9
#     print(i)

# for i in range(0, 10 , 2): #output: 0,2,4,6,8
#     print(i)

# sets  = set() #an empty set

# sets = set(["banana", "mango", "apple", "banana",78,48,59]) #set is a collection of unique elements
# print(sets) #output: {78, 48, 59, 'mango', 'banana', 'apple'} #will print the unique elements added in no particular order
# sets.add("pinapple") #adding an element to the set
# print(sets) #output: {78, 48, 59, 'mango', 'banana', 'apple', 'pinapple'} #will print the unique elements in no particular order
# sets.remove(78) #removing an element from the set
# print(sets) #output: {48, 59, 'mango', 'banana', 'apple', 'pinapple'} #will print the unique elements in no particular order
# sets.discard(48) #removing an element from the set ---both discard and remove deletes element from the set but discard will not raise an error if the element is not present in the set
# print(sets) #output: {59, 'mango', 'banana', 'apple', 'pinapple'} #will print the unique elements in no particular order

scores = [59, 87, 92, 87, 68, 95, 82] #a list of scores
unique_scores = set(scores) #converting the list to a set to get unique scores
print(unique_scores) #output: {68, 82, 87, 92, 95, 59} #will print the unique scores in no particular order

