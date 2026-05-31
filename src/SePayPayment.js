import React, { Component, createRef } from "react";
import { Platform } from "react-native";
import { WebView } from "react-native-webview";
import { DEFAULT_USER_AGENT } from "../helpers";
import { sepayHTML } from "../sources/SePay";

export default class SePayPayment extends Component {
    constructor(props) {
        super(props);
        this.webPaymentRef = createRef();
    }

    getActionUrl() {
        return this.props.actionUrl || "https://pay-sandbox.sepay.vn/v1/checkout/init";
    }

    getParams() {
        return this.props.params || {};
    }

    getContent() {
        return {
            html: sepayHTML(this.getActionUrl(), this.getParams()),
        };
    }

    handleUrl = (url = "") => {
        const {
            successUrl,
            errorUrl,
            cancelUrl,
            onSuccess,
            onError,
            onCancel,
            onUrlChange,
        } = this.props;

        if (typeof onUrlChange === "function") {
            onUrlChange(url);
        }

        if (successUrl && url.startsWith(successUrl)) {
            if (typeof onSuccess === "function") {
                onSuccess(url);
            }
            return false;
        }

        if (errorUrl && url.startsWith(errorUrl)) {
            if (typeof onError === "function") {
                onError(url);
            }
            return false;
        }

        if (cancelUrl && url.startsWith(cancelUrl)) {
            if (typeof onCancel === "function") {
                onCancel(url);
            }
            return false;
        }

        return true;
    };

    onShouldStartLoadWithRequest = (request) => {
        return this.handleUrl(request.url);
    };

    onNavigationStateChange = (navState) => {
        this.handleUrl(navState.url);
    };

    render() {
        const {
            actionUrl,
            params,
            successUrl,
            errorUrl,
            cancelUrl,
            onSuccess,
            onError,
            onCancel,
            onUrlChange,
            forceAndroidUserAgent,
            ...webViewProps
        } = this.props;

        return (
            <WebView
                ref={this.webPaymentRef}
                source={this.getContent()}
                originWhitelist={["*"]}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                scalesPageToFit={true}
                overScrollMode="never"
                nestedScrollEnabled={true}
                automaticallyAdjustContentInsets={true}
                mixedContentMode="compatibility"
                startInLoadingState={true}
                userAgent={
                    forceAndroidUserAgent
                        ? Platform.select({ android: DEFAULT_USER_AGENT, ios: "" })
                        : undefined
                }
                onShouldStartLoadWithRequest={this.onShouldStartLoadWithRequest}
                onNavigationStateChange={this.onNavigationStateChange}
                {...webViewProps}
            />
        );
    }
}