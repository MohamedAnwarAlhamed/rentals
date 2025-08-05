# Copyright (c) 2025, BWH and contributors
# For license information, please see license.txt

import frappe
from frappe import _


def execute(filters: dict | None = None):
	columns = [
		{"fieldname": "make", "label": "Make", "fieldtype": "Data"},
		{"fieldname": "total_revenue", "label": "Total Revenue", "fieldtype": "Currency", "options": "ADE"}
	]
	data = frappe.get_all("Ride Booking", fields=["SUM(total_amount) AS total_revenue", "vehicle.make"], filters={"docstatus": 1},group_by="make")

	chart = {
			"data": {
			"labels": [x.make for x in data],
			"datasets": [{"values": [x.total_revenue for x in data]}],
			},
			"type": "pie",
			}


	return columns, data, "Here is the report", chart


def get_columns() -> list[dict]:
	"""Return columns for the report.

	One field definition per column, just like a DocType field definition.
	"""
	return [
		{
			"label": _("Column 1"),
			"fieldname": "column_1",
			"fieldtype": "Data",
		},
		{
			"label": _("Column 2"),
			"fieldname": "column_2",
			"fieldtype": "Int",
		},
	]


def get_data() -> list[list]:
	"""Return data for the report.

	The report data is a list of rows, with each row being a list of cell values.
	"""
	return [
		["Row 1", 1],
		["Row 2", 2],
	]
