import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Use http in development for local backend to avoid SSL issues with self-signed certs.
const API_URL = `https://dummyjson.com/products?limit=`;

export const fetchProperties = createAsyncThunk(
    "property/fetchProperty",
    async ({ limit = 24 } = {}) => {
        const { data } = await axios.get(`${API_URL}${limit}`);
        // console.log(data);
        console.log(data.products);

        const cities = [
            "Yangon",
            "Mandalay",
            "PyiOoLwin",
            "Taunggyi",
            "Bago",
            "Myawlamyine",
        ];

        const statuses = ["For Sale", "For Rent", "Sold Out"];

        const bedsList = [1, 2, 3, 4, 5];

        const bathsList = [1, 2, 3];

        const props = data.products.map((product, idx) => ({
            id: product.id,
            title: product.title,
            description: product.description,
            price: product.price,
            thumbnail: product.thumbnail || product.images?.[0],
            avatar: product.image,
            rating: product.rating,

            city: cities[idx % cities.length], //reminder 0%6 = 0
            status: statuses[idx % statuses.length], // 0%3 =0,1,2,0,1,2 ....
            beds: bedsList[idx % bedsList.length], // 0%5=0,1,2,3,4,5....
            baths: bathsList[idx % bathsList.length], //
            area: 600 + (idx % 10) * 100, //sqft
        }));
        // Return the mapped customers array (API provides `users`, not `user`).
        console.log(props);
        return props;
    }
);

const propertySlice = createSlice({
    name: "properties",
    initialState: {
        datas: [],
        loading: false,
        error: null,
        filters: {
            query: "",
            city: "all",
            status: "all",
            minprice: "",
            maxprice: "",
        },
    },
    reducers: {
        setFilter(state, action) {
            state.filters = { ...state.filters, ...action.payload };
        },
        clearFilters(state) {
            state.filters = {
                query: "",
                city: "all",
                status: "all",
                minprice: "",
                maxprice: "",
            };
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchProperties.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProperties.fulfilled, (state, action) => {
                state.loading = false;
                // Guard against unexpected payload shape.
                state.datas = Array.isArray(action.payload)
                    ? action.payload
                    : [];
                if (!Array.isArray(action.payload)) {
                    state.error = "Unexpected response format";
                }
            })
            .addCase(fetchProperties.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.error.message || "Failed to load properties";
            });
    },
});
export const { setFilter, clearFilters } = propertySlice.actions;
export default propertySlice.reducer;
// 27PS
