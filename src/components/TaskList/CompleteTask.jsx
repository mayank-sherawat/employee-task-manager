import React from "react";

const CompleteTask = ({ data }) => {
    return (
        <div className="flex-shrink-0 h-[260px] w-[300px] p-5 
                        bg-gradient-to-br from-gray-800 to-gray-900 
                        border border-gray-700 shadow-xl rounded-xl 
                        flex flex-col justify-between transition hover:scale-105 hover:shadow-2xl duration-200">

            <div>
                <div className="flex justify-between items-center">
                    <h3 className="bg-green-600 text-white text-xs px-3 py-1 rounded-full shadow">
                        {data.category || "General"}
                    </h3>
                    <h4 className="text-xs text-gray-400">{data.date || "No Date"}</h4>
                </div>

                <h2 className="mt-4 text-lg font-semibold text-green-400 truncate">
                    {data.title || "Untitled Task"}
                </h2>
                <p className="text-sm text-gray-300 mt-2 line-clamp-2">
                    {data.description || "No description available"}
                </p>
            </div>

            <div className="mt-4">
                <button className="w-full bg-green-600 hover:bg-green-700 
                                   transition-colors duration-200 text-white 
                                   rounded-lg font-medium py-2 text-sm shadow-md">
                    ✅ Completed
                </button>
            </div>
        </div>
    );
};

export default CompleteTask;
