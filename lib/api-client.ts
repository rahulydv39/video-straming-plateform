import { IVideo } from "@/models/Video";
export type VideoFormData = Omit<IVideo, "_id">

import { create } from "domain";
import { METHODS } from "http";
import { headers } from "next/headers";

type FetchOptions = {
    method?: "GET" | "POST" | "PUT" | "DELETE";
    headers?: Record<string, string>;
    body?: any;
    };


    class ApiClient {
    private async fetch<T>(
        endpoint: string,
        options: FetchOptions = { }
    ) : Promise<T> {
        const {method= "GET", headers = {}, body} = options} = options;

        const deafaultHeaders = {
            "Content-Type": "application/json",
            ...headers,
        }
        };
    

        const response = await fetch('/api${endpoint}') , {
            method,
            headers: deafaultHeaders,
            body: body ? JSON.stringify(body) : undefined
        }
        if (!response.ok) {
            throw new Error( await response.text());
        }
        return response.json();


        async getVideos() {

            return this.fetch<Video[]>('/videos');
        }
        async createVideo(VideoData: VideoFormData) {
            return this.fetch<Video>('/videos', {
                method: 'POST',
                body: VideoData,
            });
        }

    }
    export const apiClient = new ApiClient();