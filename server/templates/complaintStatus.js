const complaintStatusTemplate = (
name,
complaintId,
status
) => {

return `

<h2>Hello ${name}</h2>

<p>Your complaint status has been updated.</p>

<p><b>Complaint ID :</b> ${complaintId}</p>

<p><b>Current Status :</b> ${status}</p>

`;

};

module.exports = complaintStatusTemplate;