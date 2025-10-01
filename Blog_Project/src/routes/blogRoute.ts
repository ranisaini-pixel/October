import { Router } from "express";

import { verifyJWT } from "../middleware/jwtVerify";
import { globalValidator } from "../middleware/globalValidationHandler";
import {
  createBlog,
  deleteBlog,
  getBlogList,
  updateBlog,
} from "../controller/blogController";
import {
  createBlogValidation,
  searchTearmValidation,
  updateBlogValidation,
  updateValidation,
} from "../utils/JoiValidation";

const router: Router = Router();

router.use(verifyJWT);
router.post(
  "/saveBlog",
  globalValidator(createBlogValidation, "body"),
  createBlog
);

// router.get("/getUser", globalValidator(updateValidation, "query"), getUserById);
router.put(
  "/updateBlog/:_id",
  globalValidator(updateValidation, "params"),
  globalValidator(updateBlogValidation, "body"),
  updateBlog
);
// router.get("/logout", globalValidator(updateValidation, "query"), logoutUser);

router.delete("/deleteBlog", deleteBlog); // token based validation

router.get(
  "/getBlogList",
  globalValidator(searchTearmValidation, "query"),
  getBlogList
);

export default router;
