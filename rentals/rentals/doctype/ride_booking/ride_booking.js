// Copyright (c) 2025, BWH and contributors
// For license information, please see license.txt

frappe.ui.form.on("Ride Booking", {
	refresh(frm) {

	},
	rate(frm) { 
		// console.log("Rate field changed");
		frm.trigger("update_total_amount");
	},
	update_total_amount(frm) {
		let total_distance = 0;
		for (let item of frm.doc.items) {
			total_distance += item.distance || 0; // Ensure distance is a number
		}

		const total_amount = frm.doc.rate * total_distance;
		frm.set_value("total_amount", total_amount);
	},
	
});

frappe.ui.form.on('Ride Booking Item', {
	refresh(frm) {
		// your code here
		// console.log("Ride Booking Item refreshed");
	},
	distance(frm, cdt, cdn) {
		// console.log(cdt, cdn);
		// console.log(frappe.get_doc(cdt, cdn));
		// my_child = frappe.get_doc(cdt, cdn);
		// frappe.model.set_value(cdt, cdn, "source", "updated source");
		// console.log("Distance field changed in Ride Booking Item");
		// let tottal_d = 0;
		// for(let item of frm.doc.items) {
		// 	// console.log(item.distance);
		// 	tottal_d += item.distance;
		// }

		// const amount = frm.doc.rate * tottal_d;
		// frm.set_value("total_amount", amount);
		frm.trigger("update_total_amount");

	},
	items_remove(frm) {
		// console.log("Item removed from Ride Booking");
		frm.trigger("update_total_amount");
	}
});
