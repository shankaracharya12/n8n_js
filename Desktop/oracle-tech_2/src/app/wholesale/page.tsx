"use client";

import { useState } from "react";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  specs: string;
  leadTime: string;
  availability: string;
}

const categories = [
  "All Products",
  "Network Equipment",
  "Wireless & Connectivity",
  "Telecom Devices",
  "Server Components",
];

const sampleProducts: Product[] = [
  {
    id: "sw-cat8-48p",
    name: "Enterprise 48-Port Cat8 Switch",
    category: "Network Equipment",
    description: "Managed gigabit switch with redundant power supplies for enterprise deployments",
    specs: "48 x 10GbE ports, VLAN support, 24V DC backup",
    leadTime: "2-3 weeks",
    availability: "In Stock",
  },
  {
    id: "router-enterprise",
    name: "Carrier-Grade Router",
    category: "Network Equipment",
    description: "Multi-protocol router for complex enterprise networks with advanced QoS",
    specs: "4 x 100GbE, BGP/OSPF support, Sub-50ms failover",
    leadTime: "1-2 weeks",
    availability: "In Stock",
  },
  {
    id: "fw-security-pro",
    name: "Advanced Security Firewall",
    category: "Network Equipment",
    description: "Next-generation firewall with threat protection and intrusion prevention",
    specs: "40 Gbps throughput, AI threat detection, VPN support",
    leadTime: "3-4 weeks",
    availability: "Available",
  },
  {
    id: "ap-wifi6e",
    name: "WiFi 6E Access Point",
    category: "Wireless & Connectivity",
    description: "High-performance wireless access point with extended range and capacity",
    specs: "802.11ax (WiFi 6E), 4x4 MIMO, PoE powered",
    leadTime: "1 week",
    availability: "In Stock",
  },
  {
    id: "fiber-module",
    name: "Fiber Optic Module - 100km",
    category: "Wireless & Connectivity",
    description: "Long-distance fiber optic transceiver for backbone connectivity",
    specs: "Single-mode fiber, 100km reach, LC connectors",
    leadTime: "2 weeks",
    availability: "In Stock",
  },
  {
    id: "5g-small-cell",
    name: "5G Small Cell Gateway",
    category: "Telecom Devices",
    description: "Compact 5G node for last-mile connectivity and indoor coverage",
    specs: "n78/n77 bands, 5W output, integrated backhaul",
    leadTime: "4-6 weeks",
    availability: "Available",
  },
  {
    id: "server-cpu-xeon",
    name: "Intel Xeon Platinum Processor",
    category: "Server Components",
    description: "Enterprise-grade processor for high-performance computing",
    specs: "32-core, 3.8GHz base, 260W TDP",
    leadTime: "1-2 weeks",
    availability: "In Stock",
  },
  {
    id: "ram-ecc-enterprise",
    name: "Enterprise DDR5 ECC Memory",
    category: "Server Components",
    description: "High-capacity server memory with error correction",
    specs: "128GB per module, 5600MHz, ECC protected",
    leadTime: "1 week",
    availability: "In Stock",
  },
];

export default function WholesalePage() {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [products] = useState<Product[]>(sampleProducts);

  const filteredProducts = selectedCategory === "All Products"
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 to-black py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-16">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-zinc-50 mb-4 leading-tight">
                Wholesale Electronics & Telecom
              </h1>
              <p className="text-xl text-zinc-300 mb-6 leading-relaxed">
                Enterprise-grade hardware, ready to deploy
              </p>
              <p className="text-lg text-zinc-400 mb-8">
                Sourcing and distribution of network equipment, telecom devices, servers, and components with predictable lead times and certified supply chains.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-3 rounded-lg bg-red-600 text-white font-medium hover:bg-red-500 transition">
                  Request Quote
                </button>
                <Link
                  href="/contact"
                  className="px-8 py-3 rounded-lg border border-red-500/50 text-red-400 font-medium hover:bg-red-500/10 transition text-center"
                >
                  Contact Sales
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-red-900/10 to-zinc-900/40 h-96 flex items-center justify-center">
                <span className="text-zinc-600 text-lg">Enterprise Hardware Showcase</span>
              </div>
            </div>
          </div>
        </section>

        {/* Service Offerings */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-zinc-50 mb-8">Our Services</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 hover:border-red-500/40 transition">
              <div className="text-3xl text-red-400 mb-3">🌐</div>
              <h3 className="text-xl font-semibold text-zinc-50 mb-3">Network Equipment</h3>
              <p className="text-zinc-300">
                Switches, routers, firewalls, and security appliances from leading manufacturers with enterprise support.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 hover:border-red-500/40 transition">
              <div className="text-3xl text-red-400 mb-3">📡</div>
              <h3 className="text-xl font-semibold text-zinc-50 mb-3">Wireless & Connectivity</h3>
              <p className="text-zinc-300">
                Access points, fiber optics, and last-mile connectivity solutions for reliable enterprise networks.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 hover:border-red-500/40 transition">
              <div className="text-3xl text-red-400 mb-3">🖥️</div>
              <h3 className="text-xl font-semibold text-zinc-50 mb-3">Server Components</h3>
              <p className="text-zinc-300">
                Processors, memory, storage, and bulk components for integrators and system builders.
              </p>
            </div>
          </div>
        </section>

        {/* Product Catalog */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-zinc-50">Product Catalog</h2>
            <Link
              href="/admin"
              className="text-sm px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-500 transition"
            >
              + Add Product
            </Link>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedCategory === category
                    ? "bg-red-600 text-white border-red-600"
                    : "border border-zinc-700 bg-zinc-900/40 text-zinc-300 hover:border-red-500/40 hover:text-red-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 hover:border-red-500/40 transition-all group"
              >
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-red-400 bg-red-500/20 rounded-full">
                    {product.category}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-zinc-50 group-hover:text-red-400 transition-colors mb-3">
                  {product.name}
                </h3>

                <p className="text-sm text-zinc-300 mb-4">
                  {product.description}
                </p>

                <div className="space-y-3 mb-6 pb-6 border-b border-zinc-700">
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider">Specifications</p>
                    <p className="text-sm text-zinc-300 mt-1">{product.specs}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-wider">Lead Time</p>
                      <p className="text-sm text-zinc-300 mt-1">{product.leadTime}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-wider">Availability</p>
                      <p className={`text-sm mt-1 font-medium ${
                        product.availability === "In Stock"
                          ? "text-green-400"
                          : "text-yellow-400"
                      }`}>
                        {product.availability}
                      </p>
                    </div>
                  </div>
                </div>

                <button className="w-full px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-500 transition">
                  Request Quote
                </button>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-zinc-400">No products found in this category.</p>
            </div>
          )}
        </section>

        {/* Supply Chain Benefits */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-zinc-50 mb-8">Why Choose Our Supply Chain</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h3 className="text-xl font-semibold text-red-400 mb-3">✓ Predictable Lead Times</h3>
              <p className="text-zinc-300">
                Established relationships with manufacturers ensure reliable delivery schedules and minimal delays.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h3 className="text-xl font-semibold text-red-400 mb-3">✓ Certified Supply Chain</h3>
              <p className="text-zinc-300">
                All products sourced through authorized distributors with full warranty and support coverage.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h3 className="text-xl font-semibold text-red-400 mb-3">✓ Volume Pricing</h3>
              <p className="text-zinc-300">
                Competitive bulk discounts and flexible pricing for integrators, resellers, and enterprise buyers.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h3 className="text-xl font-semibold text-red-400 mb-3">✓ Technical Support</h3>
              <p className="text-zinc-300">
                Expert guidance on product selection, compatibility, and deployment best practices.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 sm:p-12 text-center">
          <h2 className="text-3xl font-bold text-zinc-50 mb-4">
            Ready to Source Enterprise Hardware?
          </h2>
          <p className="text-lg text-zinc-300 mb-8 max-w-2xl mx-auto">
            Get in touch with our sales team for bulk orders, custom configurations, and volume pricing on enterprise-grade equipment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 rounded-lg bg-red-600 text-white font-medium hover:bg-red-500 transition">
              Request RFQ
            </button>
            <Link
              href="/contact"
              className="px-8 py-3 rounded-lg border border-red-500/50 text-red-400 font-medium hover:bg-red-500/10 transition"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
