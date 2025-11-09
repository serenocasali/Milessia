import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { orderNumber, email } = await request.json();

    if (!orderNumber || !email) {
      return NextResponse.json(
        { success: false, error: "Order number and email are required" },
        { status: 400 }
      );
    }

    // TODO: Implement Shopify Admin API call to find order
    // For now, return mock data structure
    const order = await lookupOrderInShopify(orderNumber, email);

    if (!order) {
      return NextResponse.json(
        { success: false, error: "Order not found" },
        { status: 404 }
      );
    }

    // Format order data for frontend
    const formattedOrder = {
      id: order.id,
      number: order.number,
      status: order.status || "confirmed",
      createdAt: order.createdAt,
      total: order.total,
      items: order.items.map((item: any) => ({
        title: item.title,
        quantity: item.quantity,
        price: item.price,
        image: item.image || "/placeholder.jpg",
      })),
      shipping: {
        name: order.shipping.name,
        address1: order.shipping.address1,
        address2: order.shipping.address2,
        city: order.shipping.city,
        zip: order.shipping.zip,
        country: order.shipping.country,
      },
      tracking: order.tracking || null,
    };

    return NextResponse.json({ success: true, order: formattedOrder });
  } catch (error) {
    console.error("Order lookup error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

async function lookupOrderInShopify(orderNumber: string, email: string) {
  // TODO: Replace with actual Shopify Admin API call
  // This is a placeholder structure

  const adminAccessToken = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;
  const storeDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;

  if (!adminAccessToken || !storeDomain) {
    console.error("Shopify credentials not configured");
    return null;
  }

  try {
    // Clean order number (remove # if present)
    const cleanOrderNumber = orderNumber.replace("#", "");

    // Shopify Admin API GraphQL query
    const query = `
      query getOrders($query: String!) {
        orders(first: 1, query: $query) {
          edges {
            node {
              id
              name
              orderNumber
              fulfillmentStatus
              createdAt
              email
              totalPriceSet {
                shopMoney {
                  amount
                  currencyCode
                }
              }
              lineItems(first: 250) {
                edges {
                  node {
                    title
                    quantity
                    variant {
                      price
                      product {
                        images(first: 1) {
                          edges {
                            node {
                              url
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
              shippingAddress {
                name
                address1
                address2
                city
                zip
                countryCodeV2
              }
              fulfillments(first: 1) {
                trackingInfo {
                  number
                  company
                  url
                }
              }
            }
          }
        }
      }
    `;

    // Search query: match email and order number
    const searchQuery = `email:${email} AND name:${cleanOrderNumber}`;

    const response = await fetch(`https://${storeDomain}/admin/api/2024-10/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": adminAccessToken,
      },
      body: JSON.stringify({
        query,
        variables: { query: searchQuery },
      }),
    });

    if (!response.ok) {
      console.error("Shopify API error:", await response.text());
      return null;
    }

    const result = await response.json();

    if (result.errors) {
      console.error("GraphQL errors:", result.errors);
      return null;
    }

    const orderNode = result.data?.orders?.edges?.[0]?.node;

    if (!orderNode) {
      return null;
    }

    // Verify email matches
    if (orderNode.email.toLowerCase() !== email.toLowerCase()) {
      return null;
    }

    // Format the order
    return {
      id: orderNode.id,
      number: orderNode.name,
      status: orderNode.fulfillmentStatus || "confirmed",
      createdAt: orderNode.createdAt,
      total: orderNode.totalPriceSet.shopMoney.amount,
      items: orderNode.lineItems.edges.map((edge: any) => ({
        title: edge.node.title,
        quantity: edge.node.quantity,
        price: edge.node.variant.price,
        image:
          edge.node.variant.product.images.edges[0]?.node.url ||
          "/placeholder.jpg",
      })),
      shipping: {
        name: orderNode.shippingAddress?.name || "",
        address1: orderNode.shippingAddress?.address1 || "",
        address2: orderNode.shippingAddress?.address2,
        city: orderNode.shippingAddress?.city || "",
        zip: orderNode.shippingAddress?.zip || "",
        country: orderNode.shippingAddress?.countryCodeV2 || "",
      },
      tracking: orderNode.fulfillments[0]?.trackingInfo?.[0]
        ? {
            number: orderNode.fulfillments[0].trackingInfo[0].number,
            carrier: orderNode.fulfillments[0].trackingInfo[0].company || "Standard",
            url: orderNode.fulfillments[0].trackingInfo[0].url || "#",
          }
        : null,
    };
  } catch (error) {
    console.error("Error looking up order:", error);
    return null;
  }
}

