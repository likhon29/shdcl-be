const express = require("express");
const authRoute = require("./auth.route");
const projectRoute = require("./project.route");
const galleryRoute = require("./gallery.route");
const jobRoute = require("./job.route");
const employeeRoute = require("./employee.route");
const branchRoute = require("./branch.route");
const applicationRoute = require("./applicant.route");
const fileRoute = require("./file.route");
const mailRoute = require("./mail.route");
const queryRoute = require("./query.route");
const expenseRoute = require("./expense.route");
const incomeRoute = require("./income.route");
const dashboardRoute = require("./dashboard.route");
const userRoute = require("./user.route");
const config = require("../../config/config");

const router = express.Router();

const defaultRoutes = [
  {
    path: "/auth",
    route: authRoute,
  },
  {
    path: "/project",
    route: projectRoute,
  },
  {
    path: "/gallery",
    route: galleryRoute,
  },
  {
    path: "/job",
    route: jobRoute,
  },
  {
    path: "/employee",
    route: employeeRoute,
  },
  {
    path: "/branch",
    route: branchRoute,
  },
  {
    path: "/application",
    route: applicationRoute,
  },
  {
    path: "/file",
    route: fileRoute,
  },
  {
    path: "/mail",
    route: mailRoute,
  },
  {
    path: "/query",
    route: queryRoute,
  },
  {
    path: "/income",
    route: incomeRoute,
  },
  {
    path: "/expense",
    route: expenseRoute,
  },
  {
    path: "/dashboard",
    route: dashboardRoute,
  },
  {
    path: "/user",
    route: userRoute,
  }
];

const devRoutes = [
  // routes available only in development mode
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

if (config.env === "development") {
  devRoutes.forEach((route) => {
    router.use(route.path, route.route);
  });
}

module.exports = router;
