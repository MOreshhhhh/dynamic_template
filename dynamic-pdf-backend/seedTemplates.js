const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Template = require("./models/Template"); // adjust if path is different

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");

    const templates = [
      {
        name: "Salary Slip",
        sections: {
          header: [
            { key: "company", label: "Company Name", mapping: "company.name", default: "ACME Corp", alignment: "center" }
          ],
          body: [
            { key: "employee_name", label: "Employee Name", mapping: "user.name", default: "John Doe", alignment: "left" },
            { key: "total_salary", label: "Total Salary", mapping: "user.payDetail.total_salary_amount", default: "0", alignment: "right" }
          ],
          footer: [
            { key: "note", label: "Note", mapping: "", default: "This is a computer generated salary slip", alignment: "center" }
          ]
        }
      },
      {
        name: "Bill",
        sections: {
          header: [
            { key: "store", label: "Store Name", mapping: "store.name", default: "SuperMart", alignment: "center" }
          ],
          body: [
            { key: "item", label: "Item", mapping: "items.0.name", default: "Unknown", alignment: "left" },
            { key: "price", label: "Price", mapping: "items.0.price", default: "0", alignment: "right" }
          ],
          footer: [
            { key: "thankyou", label: "Thank You Note", mapping: "", default: "Thank you for shopping with us!", alignment: "center" }
          ]
        }
      }
    ];

    await Template.deleteMany({});
    await Template.insertMany(templates);
    console.log("Templates seeded");

    mongoose.disconnect();
  })
  .catch(err => console.error(err));
