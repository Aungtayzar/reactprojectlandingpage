import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


// Mock API Service

const mockdatas = [
    {
        id: 1,
        name: "Web Development",
        category: "technology",
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
        price: 5000,
        duration: "4-6 weeks",
        image: "https://blog.zegocloud.com/wp-content/uploads/2024/03/types-of-web-development-services.jpg",
        features: [
            "Responsive Design",
            "SEO Optimized",
            "Fast Loading",
            "Cross-browser Compatible",
        ],
        rating: 4.8,
        review: 124,
        support: "6 months free support",
    },
    {
        id: 2,
        name: "Mobile App Development",
        category: "technology",
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
        price: 8000,
        duration: "6-8 weeks",
        image: "https://www.webtekdigital.com/wp-content/uploads/2024/10/1711974550479.jpeg",
        features: [
            "Native Performance",
            "Offline Capability",
            "Push Notification",
        ],
        rating: 4.7,
        review: 89,
        support: "10 months free support",
    },
    {
        id: 3,
        name: "UI/UX Design",
        category: "design",
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
        price: 3000,
        duration: "2-3 weeks",
        image: "https://admin.wac.co/uploads/Blog%20Media/ux_ui-01-3_5915c7e99f7fc2e0.jpg",
        features: ["User Research", "Wireframing", "Prototyping"],
        rating: 4.6,
        review: 156,
        support: "6 months free support",
    },
    {
        id: 4,
        name: "Digital Marketing",
        category: "marketing",
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
        price: 2000,
        duration: "Ongoing",
        image: "https://s44783.pcdn.co/in/wp-content/uploads/sites/3/2022/02/digital-marketing-2.jpg.optimal.jpg",
        features: [
            "SEO Optimization",
            "Social Media Management",
            "Content Strategy",
        ],
        rating: 4.8,
        review: 203,
        support: "Ongoing support",
    },
    {
        id: 5,
        name: "Cloud Solution",
        category: "technology",
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
        price: 6000,
        duration: "3-4 weeks",
        image: "https://s3-ap-south-1.amazonaws.com/ricedigitals3bucket/AUPortalContent/2021/08/12060931/Untitled-design-88.png",
        features: [
            "Cloud Migration",
            "DevOps Implementation",
            "24/7 monitoring",
        ],
        rating: 4.8,
        review: 67,
        support: "24/7 monitoring",
    },
    {
        id: 6,
        name: "Graphic Design",
        category: "Design",
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
        price: 2500,
        duration: "3-4 weeks",
        image: "https://www.accesscreative.ac.uk/wp-content/uploads/2024/07/Graphic-design-students-on-work-experience.jpg",
        features: ["Logo Design", "Color Theory"],
        rating: 4.9,
        review: 178,
        support: "Unlimited support",
    },
];

const servicesAPI = {
    fetchServices: async () => {
        //simulate API call
        await new Promise(resolve=>setTimeout(resolve,1000));
        return mockdatas;
    },

    bookService: async (serviceID, bookingData) => {
        
        await new Promise(resolve=>setTimeout(resolve,500));
        const data = {
            id: Date.now(),
            serviceID,
            ...bookingData,
            status: "confirmed",
            bookingDate: new Date().toISOString(),
        };

        console.log(`Service ${serviceID} booked with data :`,data);

        return data;
    },
};

export const fetchServices = createAsyncThunk(
    "services/fetchServices",
    async (_, { rejectWithValue }) => {
        try {
            const data = await servicesAPI.fetchServices();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchBookServices = createAsyncThunk(
    "services/fetchBookServices",
    async ({ serviceID, bookingData }, { rejectWithValue }) => {
        try {
            const data = await servicesAPI.bookService(
                serviceID,
                bookingData
            );
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const servicesSlice = createSlice({
    name: "services",
    initialState: {
        datas: [],
        bookings: [],
        loading: false,
        error: null,
        bookingLoading: false,
        bookingError: null,
        filters: {
            category: "",
            priceRange: { min: 0, max: 10000 },
            rating: 0,
        },
    },
    reducers: {
        clearError: (state) => {
            (state.error = null), (state.bookingError = null);
        },
        setFilters(state, action) {
            state.filters = { ...state.filters, ...action.payload };
        },
        clearFilters(state) {
            state.filters = {
                category: "all",
                priceRange: { min: 0, max: 10000 },
                rating: 0,
            };
        },
    },

    extraReducers: (builder) => {
        builder
            //Fetch Services
            .addCase(fetchServices.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchServices.fulfilled, (state, action) => {
                state.loading = false;
                // Guard against unexpected payload shape.
                state.datas = Array.isArray(action.payload)
                    ? action.payload
                    : [];
                if (!Array.isArray(action.payload)) {
                    state.error = "Unexpected response format";
                }
            })
            .addCase(fetchServices.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to load services";
            })
            //Fetch BookService
            .addCase(fetchBookServices.pending, (state) => {
                state.bookingLoading = true;
                state.bookingError = null;
            })
            .addCase(fetchBookServices.fulfilled, (state, action) => {
                state.bookingLoading = false;
                state.bookings.push(action.payload);
            })
            .addCase(fetchBookServices.rejected, (state, action) => {
                state.bookingLoading = false;
                state.bookingError =
                    action.error.message || "Failed to load booking services";
            });
    },
});
export const { clearError, setFilters, clearFilters } = servicesSlice.actions;
export default servicesSlice.reducer;
// 8SV
