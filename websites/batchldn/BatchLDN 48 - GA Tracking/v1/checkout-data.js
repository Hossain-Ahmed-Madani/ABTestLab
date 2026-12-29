
const data_without_discount = {
    "checkout": {
        "buyerAcceptsEmailMarketing": false,
        "buyerAcceptsSmsMarketing": false,
        "attributes": [],
        "billingAddress": {
            "address1": "Test",
            "address2": null,
            "city": "Test",
            "country": "BD",
            "countryCode": "BD",
            "firstName": "Test",
            "lastName": "Test",
            "phone": null,
            "province": null,
            "provinceCode": null,
            "zip": "1207"
        },
        "token": "c861274776341544ffbcaf89f48b7687",
        "currencyCode": "BDT",
        "discountApplications": [],
        "discountsAmount": {
            "amount": 0,
            "currencyCode": "BDT"
        },
        "email": "hewegih480@ehwit.com",
        "phone": null,
        "lineItems": [
            {
                "discountAllocations": [],
                "id": "49490881675479",
                "quantity": 5,
                "title": "Abingdon - Blue Preppy Stripe Shirt",
                "variant": {
                    "id": "49490881675479",
                    "image": {
                        "src": "https://cdn.shopify.com/s/files/1/0832/7518/6391/files/abingdon-blue-preppy-stripe-shirt.jpg?v=1784894824"
                    },
                    "price": {
                        "amount": 170,
                        "currencyCode": "BDT"
                    },
                    "product": {
                        "id": "9343705120983",
                        "title": "Abingdon - Blue Preppy Stripe Shirt",
                        "vendor": "Wax London",
                        "type": "Long Sleeve Shirts",
                        "untranslatedTitle": "Abingdon - Blue Preppy Stripe Shirt",
                        "url": "/products/abingdon-blue-preppy-stripe-shirt"
                    },
                    "sku": "AW25-SHT-ABD-BXG-BLU-S",
                    "title": "S",
                    "untranslatedTitle": "S"
                },
                "finalLinePrice": {
                    "amount": 850,
                    "currencyCode": "BDT"
                },
                "sellingPlanAllocation": null,
                "properties": [],
                "lineComponents": []
            },
            {
                "discountAllocations": [],
                "id": "49490881020119",
                "quantity": 3,
                "title": "Aston - Dark Brown Italian Wool Pinstripe Trousers",
                "variant": {
                    "id": "49490881020119",
                    "image": {
                        "src": "https://cdn.shopify.com/s/files/1/0832/7518/6391/files/aston-dark-brown-wool-pinstripe-trousers.jpg?v=1784894821"
                    },
                    "price": {
                        "amount": 230,
                        "currencyCode": "BDT"
                    },
                    "product": {
                        "id": "9343705055447",
                        "title": "Aston - Dark Brown Italian Wool Pinstripe Trousers",
                        "vendor": "Wax London",
                        "type": "Suiting",
                        "untranslatedTitle": "Aston - Dark Brown Italian Wool Pinstripe Trousers",
                        "url": "/products/aston-dark-brown-wool-pinstripe-trousers"
                    },
                    "sku": "AW25-TRO-AST-BZI-DKB-32",
                    "title": "32",
                    "untranslatedTitle": "32"
                },
                "finalLinePrice": {
                    "amount": 690,
                    "currencyCode": "BDT"
                },
                "sellingPlanAllocation": null,
                "properties": [],
                "lineComponents": []
            }
        ],
        "localization": {
            "country": {
                "isoCode": "BD"
            },
            "language": {
                "isoCode": "en-BD"
            },
            "market": {
                "id": "gid://shopify/Market/39719698647",
                "handle": "bd"
            }
        },
        "order": {
            "id": "6807581753559",
            "customer": {
                "id": "9384230682839",
                "isFirstOrder": false
            }
        },
        "delivery": {
            "selectedDeliveryOptions": [
                {
                    "cost": {
                        "amount": 1400,
                        "currencyCode": "BDT"
                    },
                    "costAfterDiscounts": {
                        "amount": 1400,
                        "currencyCode": "BDT"
                    },
                    "description": null,
                    "handle": "c861274776341544ffbcaf89f48b7687-dea98a01419e6b2bc646ed8b868e9dde",
                    "title": "Standard",
                    "type": "shipping",
                    "targetLineItems": [
                        "49490881675479",
                        "49490881020119"
                    ]
                }
            ]
        },
        "shippingAddress": {
            "address1": "Test",
            "address2": null,
            "city": "Test",
            "country": "BD",
            "countryCode": "BD",
            "firstName": "Test",
            "lastName": "Test",
            "phone": null,
            "province": null,
            "provinceCode": null,
            "zip": "1207"
        },
        "subtotalPrice": {
            "amount": 1540,
            "currencyCode": "BDT"
        },
        "shippingLine": {
            "price": {
                "amount": 1400,
                "currencyCode": "BDT"
            }
        },
        "smsMarketingPhone": null,
        "totalTax": {
            "amount": 231,
            "currencyCode": "BDT"
        },
        "totalPrice": {
            "amount": 3171,
            "currencyCode": "BDT"
        },
        "transactions": [
            {
                "amount": {
                    "amount": 3171,
                    "currencyCode": "BDT"
                },
                "gateway": "bogus",
                "paymentMethod": {
                    "type": "creditCard",
                    "name": "BOGUS"
                }
            }
        ]
    }
}

const data_with_discount = {
    checkout: {
        buyerAcceptsEmailMarketing: false,
        buyerAcceptsSmsMarketing: false,
        attributes: [],
        billingAddress: {
            address1: "Test",
            address2: null,
            city: "Test",
            country: "BD",
            countryCode: "BD",
            firstName: "Test",
            lastName: "Test",
            phone: null,
            province: null,
            provinceCode: null,
            zip: "1207",
        },
        token: "7ec295c8673d2650fbb01e29215f6bae",
        currencyCode: "BDT",
        discountApplications: [
            {
                allocationMethod: "ACROSS",
                targetSelection: "ALL",
                targetType: "LINE_ITEM",
                title: "Test0003",
                type: "DISCOUNT_CODE",
                value: {
                    percentage: 25,
                },
            },
            {
                allocationMethod: "ACROSS",
                targetSelection: "ALL",
                targetType: "LINE_ITEM",
                title: "Test0001",
                type: "DISCOUNT_CODE",
                value: {
                    percentage: 10,
                },
            },
            {
                allocationMethod: "EACH",
                targetSelection: "ALL",
                targetType: "SHIPPING_LINE",
                title: "Test0002",
                type: "DISCOUNT_CODE",
                value: {
                    percentage: 100,
                },
            },
        ],
        discountsAmount: {
            amount: 1939,
            currencyCode: "BDT",
        },
        email: "hewegih480@ehwit.com",
        phone: null,
        lineItems: [
            {
                discountAllocations: [
                    {
                        amount: {
                            amount: 172.5,
                            currencyCode: "BDT",
                        },
                        discountApplication: {
                            allocationMethod: "ACROSS",
                            targetSelection: "ALL",
                            targetType: "LINE_ITEM",
                            title: "Test0003",
                            type: "DISCOUNT_CODE",
                            value: {
                                percentage: 25,
                            },
                        },
                    },
                    {
                        amount: {
                            amount: 69,
                            currencyCode: "BDT",
                        },
                        discountApplication: {
                            allocationMethod: "ACROSS",
                            targetSelection: "ALL",
                            targetType: "LINE_ITEM",
                            title: "Test0001",
                            type: "DISCOUNT_CODE",
                            value: {
                                percentage: 10,
                            },
                        },
                    },
                ],
                id: "49490881020119",
                quantity: 3,
                title: "Aston - Dark Brown Italian Wool Pinstripe Trousers",
                variant: {
                    id: "49490881020119",
                    image: {
                        src: "https://cdn.shopify.com/s/files/1/0832/7518/6391/files/aston-dark-brown-wool-pinstripe-trousers.jpg?v=1784894821",
                    },
                    price: {
                        amount: 230,
                        currencyCode: "BDT",
                    },
                    product: {
                        id: "9343705055447",
                        title: "Aston - Dark Brown Italian Wool Pinstripe Trousers",
                        vendor: "Wax London",
                        type: "Suiting",
                        untranslatedTitle: "Aston - Dark Brown Italian Wool Pinstripe Trousers",
                        url: "/products/aston-dark-brown-wool-pinstripe-trousers",
                    },
                    sku: "AW25-TRO-AST-BZI-DKB-32",
                    title: "32",
                    untranslatedTitle: "32",
                },
                finalLinePrice: {
                    amount: 690,
                    currencyCode: "BDT",
                },
                sellingPlanAllocation: null,
                properties: [],
                lineComponents: [],
            },
            {
                discountAllocations: [
                    {
                        amount: {
                            amount: 212.5,
                            currencyCode: "BDT",
                        },
                        discountApplication: {
                            allocationMethod: "ACROSS",
                            targetSelection: "ALL",
                            targetType: "LINE_ITEM",
                            title: "Test0003",
                            type: "DISCOUNT_CODE",
                            value: {
                                percentage: 25,
                            },
                        },
                    },
                    {
                        amount: {
                            amount: 85,
                            currencyCode: "BDT",
                        },
                        discountApplication: {
                            allocationMethod: "ACROSS",
                            targetSelection: "ALL",
                            targetType: "LINE_ITEM",
                            title: "Test0001",
                            type: "DISCOUNT_CODE",
                            value: {
                                percentage: 10,
                            },
                        },
                    },
                ],
                id: "49490881675479",
                quantity: 5,
                title: "Abingdon - Blue Preppy Stripe Shirt",
                variant: {
                    id: "49490881675479",
                    image: {
                        src: "https://cdn.shopify.com/s/files/1/0832/7518/6391/files/abingdon-blue-preppy-stripe-shirt.jpg?v=1784894824",
                    },
                    price: {
                        amount: 170,
                        currencyCode: "BDT",
                    },
                    product: {
                        id: "9343705120983",
                        title: "Abingdon - Blue Preppy Stripe Shirt",
                        vendor: "Wax London",
                        type: "Long Sleeve Shirts",
                        untranslatedTitle: "Abingdon - Blue Preppy Stripe Shirt",
                        url: "/products/abingdon-blue-preppy-stripe-shirt",
                    },
                    sku: "AW25-SHT-ABD-BXG-BLU-S",
                    title: "S",
                    untranslatedTitle: "S",
                },
                finalLinePrice: {
                    amount: 850,
                    currencyCode: "BDT",
                },
                sellingPlanAllocation: null,
                properties: [],
                lineComponents: [],
            },
        ],
        localization: {
            country: {
                isoCode: "BD",
            },
            language: {
                isoCode: "en-BD",
            },
            market: {
                id: "gid://shopify/Market/39719698647",
                handle: "bd",
            },
        },
        order: {
            id: "6807530143959",
            customer: {
                id: "9384230682839",
                isFirstOrder: false,
            },
        },
        delivery: {
            selectedDeliveryOptions: [
                {
                    cost: {
                        amount: 1400,
                        currencyCode: "BDT",
                    },
                    costAfterDiscounts: {
                        amount: 0,
                        currencyCode: "BDT",
                    },
                    description: null,
                    handle: "7ec295c8673d2650fbb01e29215f6bae-dea98a01419e6b2bc646ed8b868e9dde",
                    title: "Standard",
                    type: "shipping",
                    targetLineItems: ["49490881020119", "49490881675479"],
                },
            ],
        },
        shippingAddress: {
            address1: "Test",
            address2: null,
            city: "Test",
            country: "BD",
            countryCode: "BD",
            firstName: "Test",
            lastName: "Test",
            phone: null,
            province: null,
            provinceCode: null,
            zip: "1207",
        },
        subtotalPrice: {
            amount: 1001,
            currencyCode: "BDT",
        },
        shippingLine: {
            price: {
                amount: 0,
                currencyCode: "BDT",
            },
        },
        smsMarketingPhone: null,
        totalTax: {
            amount: 150.15,
            currencyCode: "BDT",
        },
        totalPrice: {
            amount: 1151.15,
            currencyCode: "BDT",
        },
        transactions: [
            {
                amount: {
                    amount: 1151.15,
                    currencyCode: "BDT",
                },
                gateway: "bogus",
                paymentMethod: {
                    type: "creditCard",
                    name: "BOGUS",
                },
            },
        ],
    },
};
