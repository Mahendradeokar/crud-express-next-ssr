import { Post, PostPayload } from "@/types/post";
import apiClient from "./api-client";
import axios, { AxiosError } from "axios";

type ApiError = {
  code: string;
  status: number;
  details: string | Record<string, unknown>;
};

type TryCatchResult<T> =
  | {
      data: T;
      error: null;
    }
  | {
      data: null;
      error: ApiError;
    };

async function tryCatch<T>(
  promise: Promise<{ data: T }>
): Promise<TryCatchResult<T>> {
  try {
    const response = await promise;
    return { data: response.data, error: null };
  } catch (error: unknown) {
    console.log("error", error);
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<ApiError>;
      return {
        data: null,
        error: err.response?.data as ApiError,
      };
    }
    throw error;
  }
}

export const getAllPosts = async () => {
  return tryCatch(apiClient.get<Post[]>("/post"));
};

export const getPostById = async (id: string) => {
  return tryCatch(apiClient.get<Post>(`/post/${id}`));
};

export const createPost = async (payload: PostPayload) => {
  return tryCatch(apiClient.post<Post>("/post", payload));
};

export const updatePostById = async (
  id: string,
  payload: Partial<PostPayload>
) => {
  return tryCatch(apiClient.put<Post>(`/post/${id}`, payload));
};

export const deletePostById = async (id: string) => {
  return tryCatch(apiClient.delete(`/post/${id}`));
};
