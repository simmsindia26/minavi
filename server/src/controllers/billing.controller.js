import billingService from "../services/billing.service.js";

export const createBill = async (req, res, next) => {
  try {
    const bill = await billingService.createBill(req.body);

    res.status(201).json({
      success: true,
      data: bill,
    });
  } catch (err) {
    next(err);
  }
};

export const getBills = async (req, res, next) => {
  try {
    const bills = await billingService.getBills();

    res.json({
      success: true,
      data: bills,
    });
  } catch (err) {
    next(err);
  }
};

export const getBill = async (req, res, next) => {
  try {
    const bill = await billingService.getBill(req.params.id);

    res.json({
      success: true,
      data: bill,
    });
  } catch (err) {
    next(err);
  }
};

export const updateBill = async (req, res, next) => {
  try {
    const bill = await billingService.updateBill(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      data: bill,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteBill = async (req, res, next) => {
  try {
    await billingService.deleteBill(req.params.id);

    res.json({
      success: true,
      message: "Bill deleted",
    });
  } catch (err) {
    next(err);
  }
};