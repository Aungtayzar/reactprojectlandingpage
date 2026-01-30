import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { deletetodo } from "../../store/todosreducer";

export default function EditUser() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const deleteHandler = async () => {
        dispatch(deletetodo(id))
            .unwrap()
            .then(() => {
                navigate("/");
            })
            .catch((err) => console.log(err));
    };

    return (
        <div>
            <h3>Are you sure you want to delete this Todo?</h3>
            <button type="button" onClick={deleteHandler}>
                Yes, Delete
            </button>
            <button type="button" onClick={() => navigate(-1)}>
                Cancel
            </button>
        </div>
    );
}

// 15ED
