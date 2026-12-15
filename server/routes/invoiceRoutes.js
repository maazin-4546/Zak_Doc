const express = require("express");
const router = express.Router();
const {
    extractInvoice,
    updateOrInsertInvoiceData,
    getInvoiceDataFromCategory,
    getReceiptsByDateRange,
    getUserSpcificInvoice,
    deleteInvoiceData,
    getAmountWeeklySpending,
    getCategoryWiseSpending,
    getInvoiceCategoryCount,
} = require("../controllers/invoiceController");

const authMiddleware = require("../middleware/authMiddleware")
const multer = require("multer");
const upload = multer({ dest: "uploads/" });


router.post("/extract", authMiddleware, upload.single("file"), extractInvoice);

// !--------------- Invoice Operations -----------------

// Get all invoices for a specific user
router.get("/user-invoices", authMiddleware, getUserSpcificInvoice);

// update the latest inserted data
router.post("/invoices", updateOrInsertInvoiceData);


// delete invoice
router.delete("/delete-invoice/:invoiceId", authMiddleware, deleteInvoiceData);

// !--------------- Filter API's -----------------

// GET invoices based on category
router.get("/user-invoices/category/:category", authMiddleware, getInvoiceDataFromCategory);

router.get("/invoices/filter/by-date", authMiddleware, getReceiptsByDateRange);

// !--------------- Dashboard -----------------

router.get("/user-weekly-amounts", authMiddleware, getAmountWeeklySpending);

router.get("/categorywise-spending", authMiddleware, getCategoryWiseSpending);

router.get("/invoice-category-count", authMiddleware, getInvoiceCategoryCount);




module.exports = router;