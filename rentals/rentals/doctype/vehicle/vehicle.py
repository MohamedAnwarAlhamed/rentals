# Copyright (c) 2025, BWH and contributors
# For license information, please see license.txt

# import frappe
from frappe.website.website_generator import WebsiteGenerator


class Vehicle(WebsiteGenerator):
	# def before_save(self):
	# 	# Add any logic that needs to be executed before saving the vehicle document
	# 	self.title = f"{self.make} {self.model}, ({self.year})"
	
	def set_title(self):
		# This method can be used to set the title based on other fields
		self.title = f"{self.make} {self.model}, ({self.year})"
