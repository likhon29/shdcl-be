const { Income, Expense } = require("../models");

const findMonthStat = async (month, year) => {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth =
    today.getMonth() + 1 < 10
      ? `0${today.getMonth() + 1}`
      : today.getMonth() + 1;
  const monthOfDate = `${currentYear}-${currentMonth}`;
  console.log(monthOfDate);
  const result1 = await Income.find({
    date: { $regex: monthOfDate, $options: "i" },
  })
    .populate("userId")
    .populate("projectId");
  const result2 = await Expense.find({
    date: { $regex: monthOfDate, $options: "i" },
  })
    .populate("userId")
    .populate("projectId");
  const mp = new Map();

  result1.forEach((projects) => {
    const date = projects.date;
    mp.set(date, [0, 0]);
    projects.income.forEach((obj) => {
      const pr = mp.get(date);
      const amount = obj.amount;
      if (pr.first == NaN || pr.first == undefined) pr.first = 0;
      if (pr.second == NaN || pr.second == undefined) pr.second = 0;
      if (amount == NaN || amount == undefined) amount = 0;
      mp.set(date, [pr.first + amount, pr.second]);
    });
  });

  result2.forEach((projects) => {
    const date = projects.date;
    if (mp.get(date) == null) mp.set(date, [0, 0]);
    projects.expense.forEach((obj) => {
      const pr = mp.get(date);
      const amount = obj.amount;
      if (pr.first == NaN || pr.first == undefined) pr.first = 0;
      if (pr.second == NaN || pr.second == undefined) pr.second = 0;
      if (amount == NaN || amount == undefined) amount = 0;
      mp.set(date, [pr[0], pr[1] + amount]);
    });
  });
  const result = [];
  mp.forEach((value, key) => {
    result.push({
      date: key,
      income: value[0],
      expense: value[1],
    });
  });
  return result;
};

module.exports = {
  findMonthStat,
};
