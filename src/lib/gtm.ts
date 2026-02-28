declare global {
  interface Window {
    dataLayer: any[];
  }
}

export const pushToDataLayer = (data: Record<string, any>) => {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];

  // Push event with ecommerce: null to clear previous data
  window.dataLayer.push(function () {
    // @ts-ignore
    this.reset();
  });

  // Then push the new event data
  window.dataLayer.push(data);
};

export const trackEvent = {
  phoneClick: (phoneNumber: string, location?: string) => {
    pushToDataLayer({
      event: "phone_click",
      click_type: "phone",
      phone_number: phoneNumber,
      ...(location && { location }),
    });
  },

  emailClick: (email: string, location: string) => {
    pushToDataLayer({
      event: "email_click",
      click_type: "email",
      email: email,
      location: location,
    });
  },

  whatsappClick: (phoneNumber: string, location?: string) => {
    pushToDataLayer({
      event: "whatsapp_click",
      click_type: "whatsapp",
      phone_number: phoneNumber,
      ...(location && { location }),
    });
  },

  buttonClick: (buttonName: string, location: string) => {
    pushToDataLayer({
      event: "button_click",
      button_name: buttonName,
      location: location,
    });
  },

  serviceClick: (serviceName: string, location?: string) => {
    pushToDataLayer({
      event: "service_click",
      service_name: serviceName,
      ...(location && { location }),
    });
  },

  formSubmit: (formName: string) => {
    pushToDataLayer({
      event: "form_submit",
      form_name: formName,
    });
  },

  appointmentRequest: (source: string) => {
    pushToDataLayer({
      event: "appointment_request",
      source: source,
    });
  },
};
