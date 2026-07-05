const { Parser } = require("json2csv");

const exportComplaintsToCSV = (complaints) => {
    const fields = [
        {
            label: "Complaint ID",
            value: "complaintId"
        },
        {
            label: "Title",
            value: "title"
        },
        {
            label: "Description",
            value: "description"
        },
        {
            label: "Category",
            value: "category"
        },
        {
            label: "Priority",
            value: "priority"
        },
        {
            label: "Department",
            value: "department"
        },
        {
            label: "Status",
            value: "status"
        },
        {
            label: "Assigned To",
            value: "assignedTo"
        },
        {
            label: "Assigned Email",
            value: "assignedEmail"
        },
        {
            label: "Location",
            value: "location"
        },
        {
            label: "Latitude",
            value: "latitude"
        },
        {
            label: "Longitude",
            value: "longitude"
        },
        {
            label: "AI Category",
            value: "aiCategory"
        },
        {
            label: "AI Priority",
            value: "aiPriority"
        },
        {
            label: "AI Department",
            value: "aiDepartment"
        },
        {
            label: "Remarks",
            value: "remarks"
        },
        {
            label: "Assigned Date",
            value: row =>
                row.assignedDate
                    ? new Date(row.assignedDate).toLocaleString()
                    : ""
        },
        {
            label: "Due Date",
            value: row =>
                row.dueDate
                    ? new Date(row.dueDate).toLocaleString()
                    : ""
        },
        {
            label: "Resolved At",
            value: row =>
                row.resolvedAt
                    ? new Date(row.resolvedAt).toLocaleString()
                    : ""
        },
        {
            label: "Created At",
            value: row =>
                row.createdAt
                    ? new Date(row.createdAt).toLocaleString()
                    : ""
        },
        {
            label: "Updated At",
            value: row =>
                row.updatedAt
                    ? new Date(row.updatedAt).toLocaleString()
                    : ""
        }
    ];

    const parser = new Parser({ fields });

    return parser.parse(complaints);
};

module.exports = exportComplaintsToCSV;