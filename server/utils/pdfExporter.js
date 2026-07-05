const PDFDocument = require("pdfkit");

const exportComplaintsToPDF = (complaints) => {

    const doc = new PDFDocument({
        margin: 40,
        size: "A4"
    });

    doc.fontSize(20)
        .text("Smart Complaint Management System", {
            align: "center"
        });

    doc.moveDown();

    doc.fontSize(15)
        .text("Complaint Report", {
            align: "center"
        });

    doc.moveDown();

    doc.fontSize(10);

    complaints.forEach((complaint, index) => {

        doc.text(`Complaint ${index + 1}`);

        doc.text(`Complaint ID : ${complaint.complaintId}`);

        doc.text(`Title        : ${complaint.title}`);

        doc.text(`Category     : ${complaint.category}`);

        doc.text(`Priority     : ${complaint.priority}`);

        doc.text(`Department   : ${complaint.department}`);

        doc.text(`Status       : ${complaint.status}`);

        doc.text(`Assigned To  : ${complaint.assignedTo}`);

        doc.text(`Location     : ${complaint.location}`);

        doc.text(
            `Created At   : ${
                complaint.createdAt
                    ? new Date(complaint.createdAt).toLocaleString()
                    : ""
            }`
        );

        doc.text(
            `Due Date     : ${
                complaint.dueDate
                    ? new Date(complaint.dueDate).toLocaleString()
                    : ""
            }`
        );

        doc.moveDown();

        doc.moveTo(40, doc.y)
            .lineTo(550, doc.y)
            .stroke();

        doc.moveDown();

    });

    return doc;

};

module.exports = exportComplaintsToPDF;