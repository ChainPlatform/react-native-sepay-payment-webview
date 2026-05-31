export function sepayHTML(actionUrl = "", params = {}) {
    const escapeHtml = (value = "") => {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    };

    const inputs = Object.entries(params).map(([key, value]) => {
        return `<input type="hidden" name="${escapeHtml(key)}" value="${escapeHtml(value)}" />`;
    }).join("");

    return `
        <!DOCTYPE html>
        <html>
            <head>
                <meta charset="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Accept a payment</title>
                <meta name="author" content="santran686@gmail.com">
                <meta name="author" content="chainplatform.net">
                <style>
                    html, body {
                        margin: 0;
                        padding: 0;
                        background: #ffffff;
                    }
                </style>
            </head>
            <body onload="document.forms[0].submit()">
                <form method="POST" action="${escapeHtml(actionUrl)}">
                    ${inputs}
                </form>
            </body>
        </html>
    `;
}