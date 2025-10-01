import userModel, { IUser } from "../models/userModel";
import { NextFunction, Request, Response } from "express";
import * as dotenv from "dotenv";
import { ApiError } from "../utils/ApiError";
import { ApiResponse } from "../utils/ApiResponse";
import blogsModel, { IBlog } from "../models/blogModel";
import { pagination } from "../utils/pagination";

dotenv.config();

export const createBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { title, content, author } = req.body;

    const newBlog: IBlog = new blogsModel({
      title,
      content,
      author,
    });

    let blogCreated = await newBlog?.save();

    if (!blogCreated) {
      return next(new ApiError(400, "Blog not created"));
    }

    const blogWithAuthor = await blogsModel.aggregate([
      {
        $match: { _id: blogCreated._id },
      },
      {
        $lookup: {
          from: "users",
          localField: "author",
          foreignField: "_id",
          as: "authorDetails",
        },
      },
      {
        $unwind: "$authorDetails",
      },
      {
        $project: {
          title: 1,
          content: 1,
          createdAt: 1,
          "authorDetails._id": 1,
          "authorDetails.username": 1,
          "authorDetails.profileImage": 1,
        },
      },
    ]);

    return res
      .status(201)
      .json(new ApiResponse(201, "Blog created successfully", blogWithAuthor));
  } catch (error: any) {
    console.log(error);
    return next(error);
  }
};

export const updateBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { _id } = req.params;

    await blogsModel.findByIdAndUpdate(
      { _id },
      {
        $set: {
          title: req.body.title,
          content: req.body.content,
        },
      },
      {
        new: true,
      }
    );

    let updatedBlogData = await blogsModel.findById({ _id });

    if (!updatedBlogData) {
      return next(new ApiError(400, "Blog not updated"));
    } else {
      return res
        .status(200)
        .json(new ApiResponse(200, "Blog Updated", updatedBlogData));
    }
  } catch (error: any) {
    console.log("Error:", error);
    next(error);
  }
};

export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await userModel
      .findById(res.locals.user._id)
      .select("-password -isDeleted -token");

    if (!user) {
      return next(new ApiError(400, "User not found"));
    } else {
      return res.status(200).json(new ApiResponse(200, "user Details", user));
    }
  } catch (error: any) {
    console.log("Error:", error);
    next(error);
  }
};

export const deleteBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    let _id = res.locals.user._id;
    let blog = await blogsModel.findById({ _id });
    let addDeletedToTitle = blog?.title + "_deleted_blog";

    const deleted = await userModel.findByIdAndUpdate(
      { _id },
      {
        $set: {
          isDeleted: true,
          title: addDeletedToTitle,
        },
      }
    );

    if (!deleted) {
      return next(new ApiError(400, "Blog not deleted"));
    } else {
      return res
        .status(200)
        .json(new ApiResponse(200, "Blog deleted successfully", null));
    }
  } catch (error: any) {
    console.log("Error:", error);
    next(error);
  }
};

export const getBlogList = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { page = 1, limit = 10, searchTerm } = req.query;

    const result = await pagination(blogsModel, {
      page: Number(page),
      limit: Number(limit),
      searchTerm: searchTerm as string,
      lookup: {
        from: "users",
        localField: "author",
        foreignField: "_id",
        as: "authorDetails",
        pipeline: [{ $project: { username: 1, bio: 1, profile_picture: 1 } }],
        k,
      },
    });

    if (!result) {
      return next(new ApiError(404, "City not found"));
    }

    return res.status(200).json(new ApiResponse(200, "Blog List", result));
  } catch (error: any) {
    console.error("Error:", error);
    next(error);
  }
};

function next(arg0: ApiError) {
  throw new Error("Function not implemented.");
}
function data(value: string): string | PromiseLike<string> {
  throw new Error("Function not implemented.");
}
