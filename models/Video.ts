import mongoose, {Schema, model, models} from "mongoose";

export const VIDEO_DIMENSIONS = ["360p", "480p", "720p", "1080p", "4K"] as const;

export interface IVideo {
    title: string;
    description: string;
    videourl: string;
    thubnailUrl: string;
    controls: boolean;
    dimensions: typeof VIDEO_DIMENSIONS[number];
    _id?: mongoose.Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;

    transformation?: {
        width: number;
        height: number;
        quality?: number;
    }
}

const videoSchema = new Schema<IVideo>(
    {
        title: {type: String, required: true},
        description: {type: String, required: true},
        videourl: {type: String, required: true},
        thubnailUrl: {type: String, required: true},
        controls: {type: Boolean, default: true},
        transformation: {
            height: {type: Number,  required: true},
            width: {type: Number, required: true},
            quality: {type: Number, required: false, min: 1, max: 100
            },
        }
    },
    {timestamps: true}
);

 const Video = models.Video || model<IVideo>("Video", videoSchema);
    
export default Video; 