const complaintSubmittedTemplate = (name, complaintId, title) => {

return `

<h2>Hello ${name}</h2>

<p>Your complaint has been submitted successfully.</p>

<hr>

<h3>Complaint Details</h3>

<p><b>Complaint ID :</b> ${complaintId}</p>

<p><b>Title :</b> ${title}</p>

<p>Status : Pending</p>

<p>Thank you for using Smart Complaint Management System.</p>

`;

};

module.exports = complaintSubmittedTemplate;