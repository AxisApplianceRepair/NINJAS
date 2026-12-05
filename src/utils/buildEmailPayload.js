export const buildBookingBody = (values) => {
  return [
    `First Name: ${values.firstName}`,
    values.lastName && `Last Name: ${values.lastName}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    `Street Address: ${values.streetAddress}`,
    `ZIP Code: ${values.zipCode}`,
    `Requested Day & Time: ${values.requestedDayTime}`,
    `Appliance Type: ${values.applianceType}`,
    `Appliance Brand: ${values.applianceBrand}`,
    values.model && `Model: ${values.model}`,
    values.serial && `Serial: ${values.serial}`,
    `Description: ${values.description}`,
  ]
    .filter(Boolean)
    .join("\n");
};

export const buildBookingPayload = (values, { to }) => {
  const fullName = [values.firstName, values.lastName]
    .filter(Boolean)
    .join(" ");

  return {
    to,
    subject: `${fullName} - ${values.phone}`,
    body: buildBookingBody(values),
    isHTML: false 
  };
};

export const buildContactBody = (values) =>
  [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Request type: ${values.service}`,
    `Message: ${values.description}`,
  ].join("\n");

export const buildContactPayload = (values, { to }) => ({
  from: values.name,
  to,
  sub: `${values.name} — ${values.phone}`,
  body: buildContactBody(values),
  time: Math.floor(Date.now() / 1000),
});