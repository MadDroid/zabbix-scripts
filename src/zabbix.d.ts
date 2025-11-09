// Variable passed to a item script or preprocessing script.
// For item scripts, this will be a JSON.
// For preprocessing scripts, this will be the value returned by the item.
const value: string;

class Zabbix {
    public static log(loglevel: number, message: string): void;
    public static sleep(delay: number): void;
}

class HttpRequest {

    // Adds HTTP header field. 
    // This field is used for all following requests until cleared with the clearHeader() method.
    // The total length of header fields that can be added to a single HttpRequest object is limited to 128 Kbytes (special characters and header names included).
    public addHeader(value: string): void;

    // Clears HTTP header. 
    // If no header fields are set, HttpRequest will set Content-Type to application/json if the data being posted is JSON-formatted; text/plain otherwise.
    public clearHeader(value: string): void;

    // Sends HTTP CONNECT request to the URL and returns the response.
    public connect(url: string): any;

    // Allows to specify any HTTP method in the first parameter. 
    // Sends the method request to the URL with optional data payload and returns the response.
    public customRequest(method: string, url: string, data?: any): any;

    // Sends HTTP DELETE request to the URL with optional data payload and returns the response.
    public delete(url: string, data?: any): any;

    // Returns the object of received HTTP header fields.
    // The asArray parameter may be set to "true" (e.g., getHeaders(true)), "false" or be undefined. 
    // If set to "true", the received HTTP header field values will be returned as arrays; this should be used to retrieve the field values of multiple same-name headers.
    // If not set or set to "false", the received HTTP header field values will be returned as strings.
    public getHeaders(asArray?: boolean): any;

    // Sends HTTP GET request to the URL with optional data payload and returns the response.
    public get(url: string, data?: any): any;

    // Sends HTTP HEAD request to the URL and returns the response.
    public head(url: string): any;

    // Sends HTTP OPTIONS request to the URL and returns the response.
    public options(url: string): any;

    // Sends HTTP PATCH request to the URL with optional data payload and returns the response.
    public patch(url: string, data?: any): any;

    // Sends HTTP PUT request to the URL with optional data payload and returns the response.
    public put(url: string, data?: any): any;

    // Sends HTTP POST request to the URL with optional data payload and returns the response.
    public post(url: string, data?: any): any;

    // Returns the status code of the last HTTP request.
    public getStatus(): number;

    // Sets HTTP proxy to "proxy" value. If this parameter is empty, then no proxy is used.
    public setProxy(proxy?: any): void;

    // Sets enabled HTTP authentication methods (HTTPAUTH_BASIC, HTTPAUTH_DIGEST, HTTPAUTH_NEGOTIATE, HTTPAUTH_NTLM, HTTPAUTH_NONE) in the 'bitmask' parameter.
    // The HTTPAUTH_NONE flag allows to disable HTTP authentication.
    // Examples:
    // request.setHttpAuth(HTTPAUTH_NTLM | HTTPAUTH_BASIC, username, password)
    // request.setHttpAuth(HTTPAUTH_NONE)
    public setHttpAuth(bitmask: number, username: string, password: string): void;

    // Sends HTTP TRACE request to the URL with optional data payload and returns the response.
    public trace(url: string, data?: any): any;
}
