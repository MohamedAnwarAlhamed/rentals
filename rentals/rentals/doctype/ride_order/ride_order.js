// Copyright (c) 2025, BWH and contributors
// For license information, please see license.txt

frappe.ui.form.on("Ride Order", {
    onload(frm) {
        console.log("Ride Order Form Loaded");
    },
    setup(frm) {
        console.log("Setting up Ride Order Form");
    },
    refresh(frm) {
        console.log("Refreshing Ride Order Form");

        if (frm.doc.status === "New") {
            frm.add_custom_button("Accept", () => {
                // frappe.show_alert("Ride Order Accepted")
                frm.set_value("status", "Accepted");
                frm.save();
            }, "Actions");
            frm.add_custom_button("Reject", () => {
                // frappe.show_alert("Ride Order Accepted")
                frm.set_value("status", "Rejected");
                frm.save();
            }, "Actions");
        }
    },
    status(frm) {
        console.log("Status changed");
    }
});
