import { body } from "express-validator";

const schemaValidator = () => {
  return [
    body("title")
      .notEmpty()
      .withMessage("title is NOT Provided.")
      .isLength({ min: 2 })
      .withMessage("at least 2 digits."),
    body("price")
      .notEmpty()
      .withMessage("price is NOT Provided")
  ];
};

export default schemaValidator;
