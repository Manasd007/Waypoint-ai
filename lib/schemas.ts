export const batch1Schema = {
    type: "object",
    properties: {
        abouttheplace: { type: "string" },
        besttimetovisit: { type: "string" },
    },
    required: ["abouttheplace", "besttimetovisit"],
    additionalProperties: false,
};

export const batch2Schema = {
    type: "object",
    properties: {
        adventuresactivitiestodo: {
            type: "array",
            items: { type: "string" },
        },
        localcuisinerecommendations: {
            type: "array",
            items: { type: "string" },
        },
        packingchecklist: {
            type: "array",
            items: { type: "string" },
        },
    },
    required: ["adventuresactivitiestodo", "localcuisinerecommendations", "packingchecklist"],
    additionalProperties: false,
};

export const batch3Schema = {
    type: "object",
    properties: {
        itinerary: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    title: { type: "string" },
                    morning: {
                        type: "array",
                        items: {
                            type: "object",
                            properties: {
                                description: { type: "string" },
                                brief: { type: "string" },
                            },
                            required: ["description", "brief"],
                            additionalProperties: false,
                        },
                    },
                    afternoon: {
                        type: "array",
                        items: {
                            type: "object",
                            properties: {
                                description: { type: "string" },
                                brief: { type: "string" },
                            },
                            required: ["description", "brief"],
                            additionalProperties: false,
                        },
                    },
                    evening: {
                        type: "array",
                        items: {
                            type: "object",
                            properties: {
                                description: { type: "string" },
                                brief: { type: "string" },
                            },
                            required: ["description", "brief"],
                            additionalProperties: false,
                        },
                    },
                },
                required: ["title", "morning", "afternoon", "evening"],
                additionalProperties: false,
            },
        },
        topplacestovisit: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    name: { type: "string" },
                    coordinates: {
                        type: "object",
                        properties: {
                            lat: { type: "number" },
                            lng: { type: "number" },
                        },
                        required: ["lat", "lng"],
                        additionalProperties: false,
                    },
                },
                required: ["name", "coordinates"],
                additionalProperties: false,
            },
        },
    },
    required: ["itinerary", "topplacestovisit"],
    additionalProperties: false,
};
