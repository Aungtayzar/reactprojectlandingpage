import React from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { updatetodo } from "../../store/todosreducer";

export default function EditUser() {
    const { id } = useParams();
    const currenttodo = useSelector((state) =>
        state.todos.todos.find(
            (todo) => todo.id === id || todo.id === parseInt(id)
        )
    );
    const [title, setTitle] = useState(currenttodo?.title || "");
    const [completed, setCompleted] = useState(currenttodo?.completed || "");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const submitHandler = async (e) => {
        e.preventDefault();

        dispatch(updatetodo({ id: parseInt(id), title, completed }))
            .unwrap()
            .then(() => {
                navigate("/");
            });
    };

    if (!currenttodo) return <p>User not found.</p>;

    return (
        <div>
            <h3>Update Todo</h3>
            <form onSubmit={submitHandler}>
                <input
                    type="text"
                    placeholder="Enter Your Name"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <input
                    type="checkbox"
                    placeholder="Enter Your Email"
                    value={completed}
                    onChange={(e) => setCompleted(e.target.checked)}
                />
                <button type="submit">Update</button>
            </form>
        </div>
    );
}

// 12TD
