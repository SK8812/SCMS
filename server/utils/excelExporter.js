const ExcelJS = require("exceljs");

const exportComplaintsToExcel = async (complaints) => {

    const workbook = new ExcelJS.Workbook();

    workbook.creator = "Smart Complaint Management System";
    workbook.created = new Date();

    const worksheet = workbook.addWorksheet("Complaints Report");

    worksheet.columns = [
        { header: "Complaint ID", key: "complaintId", width: 18 },
        { header: "Title", key: "title", width: 30 },
        { header: "Category", key: "category", width: 20 },
        { header: "Priority", key: "priority", width: 15 },
        { header: "Department", key: "department", width: 20 },
        { header: "Status", key: "status", width: 18 },
        { header: "Assigned To", key: "assignedTo", width: 25 },
        { header: "Location", key: "location", width: 30 },
        { header: "Created At", key: "createdAt", width: 22 },
        { header: "Due Date", key: "dueDate", width: 22 }
    ];

    worksheet.getRow(1).font = {
        bold: true
    };

    worksheet.getRow(1).alignment = {
        vertical: "middle",
        horizontal: "center"
    };

    complaints.forEach((complaint) => {

        worksheet.addRow({

            complaintId: complaint.complaintId,

            title: complaint.title,

            category: complaint.category,

            priority: complaint.priority,

            department: complaint.department,

            status: complaint.status,

            assignedTo: complaint.assignedTo,

            location: complaint.location,

            createdAt: complaint.createdAt
                ? new Date(complaint.createdAt).toLocaleString()
                : "",

            dueDate: complaint.dueDate
                ? new Date(complaint.dueDate).toLocaleString()
                : ""

        });

    });

    return workbook;

};

module.exports = exportComplaintsToExcel;