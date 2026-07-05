const complaintAssignedTemplate = (
name,
complaintId,
department
) => {

return `

<h2>Hello ${name}</h2>

<p>Your complaint has been assigned.</p>

<p><b>Complaint ID:</b> ${complaintId}</p>

<p><b>Department:</b> ${department}</p>

<p>Please wait while our team reviews it.</p>

`;

};

module.exports = complaintAssignedTemplate;