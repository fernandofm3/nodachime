export default function Loading() {
    return (
        <div
            className="w-100 d-flex justify-content-center align-items-center fixed-top bg-dark opacity-75"
            style={{ height: "100vh" }}
        >
            <div
                className="spinner-border text-light"
                style={{ width: "5rem", height: "5rem" }}
                role="status"
            >
                <span className="visually-hidden fs-1">Loading...</span>
            </div>
        </div>
    );
}
