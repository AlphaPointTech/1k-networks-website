const validateFormData = (type, name, value) => {
  if (type === "tel") {
    const phoneRegex = /^[7-9][0-9]{9}$/;

    if (!phoneRegex.test(value)) {
      return {
        [name]: "Phone Number is not valid. Please check.",
      };
    }
  }

  if (type === "email") {
    const emailRegex = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (!emailRegex.test(value)) {
      return {
        [name]: "Email Address is not valid. Please check.",
      };
    }
  }

  if (type === "text") {
    if (!value || value === "") {
      return {
        [name]: "Input field can't be empty.",
      };
    }
  }

  return false;
};

export default validateFormData;
