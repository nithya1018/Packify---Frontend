import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Package, Truck, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useDispatch, useSelector } from 'react-redux';
import { calculateCostThunk } from '@/features/parcels/parcelSlice';

const parcelCategories = [
  'documents',
  'electronics',
  'fragile',
  'clothing',
  'food',
  'medicine',
  'cosmetics',
  'books',
  'small package',
  'large package',
];

const CalculateCost = () => {
  const dispatch = useDispatch();
  // FIX: the slice stores this as "costQuote", not "costResult".
  // Renaming it here during destructuring so the rest of the component
  // (which already references costResult) doesn't need to change.
  const { costQuote: costResult, costLoading } = useSelector((state) => state.parcels);

  const [form, setForm] = useState({
    originCity: '',
    destinationCity: '',
    shipmentType: '',
    deliveryType: '',
    parcelCategory: '',
    weight: '',
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCalculate = () => {
    if (
      !form.originCity ||
      !form.destinationCity ||
      !form.shipmentType ||
      !form.deliveryType ||
      !form.parcelCategory ||
      !form.weight
    ) {
      return;
    }
    dispatch(
      calculateCostThunk({
        ...form,
        weight: Number(form.weight),
      })
    );
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Calculate Shipping Cost
          </h1>
          <p className="mt-2 text-muted-foreground">
            Get an instant estimate for your parcel delivery
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-primary" />
                  Shipment Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Cities */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Origin City</Label>
                    <Input
                      placeholder="e.g. Mumbai"
                      value={form.originCity}
                      onChange={(e) => handleChange('originCity', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Destination City</Label>
                    <Input
                      placeholder="e.g. Delhi"
                      value={form.destinationCity}
                      onChange={(e) => handleChange('destinationCity', e.target.value)}
                    />
                  </div>
                </div>

                {/* Shipment Type */}
                <div className="space-y-2">
                  <Label>Shipment Type</Label>
                  <Select
                    value={form.shipmentType}
                    onValueChange={(v) => handleChange('shipmentType', v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select shipment type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="national">National</SelectItem>
                      <SelectItem value="international">International</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Delivery Type */}
                <div className="space-y-2">
                  <Label>Delivery Type</Label>
                  <Select
                    value={form.deliveryType}
                    onValueChange={(v) => handleChange('deliveryType', v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select delivery type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sameDay">Same Day</SelectItem>
                      <SelectItem value="overnight">Overnight</SelectItem>
                      <SelectItem value="standard">Standard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Parcel Category */}
                <div className="space-y-2">
                  <Label>Parcel Category</Label>
                  <Select
                    value={form.parcelCategory}
                    onValueChange={(v) => handleChange('parcelCategory', v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {parcelCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Weight */}
                <div className="space-y-2">
                  <Label>Weight (kg)</Label>
                  <Input
                    type="number"
                    placeholder="e.g. 2.5"
                    min="0.1"
                    step="0.1"
                    value={form.weight}
                    onChange={(e) => handleChange('weight', e.target.value)}
                  />
                </div>

                <Button
                  onClick={handleCalculate}
                  disabled={costLoading}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                >
                  {costLoading ? 'Calculating...' : 'Calculate Cost'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Result */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            {costResult ? (
              <>
                <Card className="border-border/50 shadow-sm">
                  <CardHeader>
                    <CardTitle className="font-display flex items-center gap-2">
                      <Package className="h-5 w-5 text-accent" />
                      Cost Estimate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-6">
                      <p className="text-sm text-muted-foreground mb-2">
                        Estimated Shipping Cost
                      </p>
                      <p className="font-display text-4xl font-bold text-primary">
                        {costResult.estimatedCostFormatted || `₹${costResult.estimatedCost}`}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        Inclusive of all taxes
                      </p>
                    </div>

                    <div className="space-y-3 mt-4 border-t pt-4">
                      {[
                        ['Origin', costResult.originCity],
                        ['Destination', costResult.destinationCity],
                        ['Shipment Type', costResult.shipmentType],
                        ['Delivery Type', costResult.deliveryType],
                        ['Category', costResult.parcelCategory],
                        ['Weight', `${costResult.weight} kg`],
                      ].map(([label, value]) => (
                        <div key={label} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{label}</span>
                          <span className="font-medium capitalize">{value}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Breakdown */}
                {costResult.breakdown && (
                  <Card className="border-border/50 shadow-sm">
                    <CardHeader>
                      <CardTitle className="font-display text-sm flex items-center gap-2">
                        <Truck className="h-4 w-4 text-primary" />
                        Price Breakdown
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      {[
                        ['Base Rate', `₹${costResult.breakdown.baseRate}`],
                        ['Weight Charge', `₹${costResult.breakdown.weightCharge}`],
                        ['Delivery Charge', `₹${costResult.breakdown.deliveryTypeCharge}`],
                        ['Category Charge', `₹${costResult.breakdown.categoryCharge}`],
                      ].map(([label, value]) => (
                        <div key={label} className="flex justify-between">
                          <span className="text-muted-foreground">{label}</span>
                          <span className="font-medium">{value}</span>
                        </div>
                      ))}
                      <div className="flex justify-between font-bold border-t pt-2 text-primary">
                        <span>Total</span>
                        <span>₹{costResult.breakdown.total}</span>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            ) : (
              <Card className="border-border/50 shadow-sm h-full">
                <CardContent className="flex flex-col items-center justify-center h-64 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    Get Your Estimate
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Fill in the shipment details on the left to calculate your shipping cost instantly.
                  </p>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CalculateCost;