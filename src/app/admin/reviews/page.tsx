import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { MOCK_REVIEWS } from "@/lib/mock-dashboard-data";
import { PRODUCTS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { Star } from "lucide-react";

export default function AdminReviewsPage() {
  return (
    <div>
      <PageHeader
        title="Reviews"
        description="Moderate customer product reviews and ratings."
      />

      <div className="space-y-4">
        {MOCK_REVIEWS.map((review) => {
          const product = PRODUCTS.find((p) => p.id === review.productId);
          return (
            <div
              key={review.id}
              className="rounded-sm border border-white/5 bg-charcoal/40 p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`size-3.5 ${
                            i < review.rating
                              ? "fill-gold text-gold"
                              : "text-soft-grey"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-champagne">{review.title}</span>
                  </div>
                  <p className="mt-2 text-sm text-soft-grey">{review.body}</p>
                  <p className="mt-3 text-xs text-soft-grey">
                    {review.customerName} · {formatDate(review.createdAt)}
                    {product && ` · ${product.name}`}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button variant="outline" size="sm">
                    Approve
                  </Button>
                  <Button variant="ghost" size="sm">
                    Remove
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
