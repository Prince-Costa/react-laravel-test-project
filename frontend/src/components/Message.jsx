import { useEffect, useState } from "react";

export default function Message({ message, type, timeout = 3000 }) {
    const [visible, setVisible] = useState(!!message);

    useEffect(() => {
        if (message) {
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), timeout);
            return () => clearTimeout(timer);
        }
    }, [message, timeout]);

    if (!visible) return null;

    return (
        <div className={`alert alert-${type}`}>
            <span>{message}</span>
        </div>
    );
}
