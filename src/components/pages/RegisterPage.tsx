import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../App';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Checkbox } from '../ui/checkbox';
import { Scale, Loader2, Upload, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { Progress } from '../ui/progress';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'vendor' as 'vendor' | 'government',
    company: '',
    gst: '',
    pan: '',
  });
  const [kycStep, setKycStep] = useState(1);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (!agreedToTerms) {
      toast.error('Please accept the terms and conditions');
      return;
    }

    setLoading(true);

    try {
      await register(formData);
      toast.success('Registration successful! Please complete KYC verification.');
      setKycStep(2);
      
      // Simulate KYC completion
      setTimeout(() => {
        setKycStep(3);
        toast.success('KYC verification submitted successfully!');
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      }, 2000);
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-700">
              <Scale className="h-7 w-7 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-semibold text-gray-900">TenderHub</span>
              <span className="text-xs text-gray-500">Government e-Procurement</span>
            </div>
          </Link>
        </div>

        {/* Progress Steps */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Registration Progress</span>
            <span className="text-sm text-muted-foreground">{kycStep}/3</span>
          </div>
          <Progress value={(kycStep / 3) * 100} className="h-2" />
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span className={kycStep >= 1 ? 'text-blue-600' : ''}>Basic Info</span>
            <span className={kycStep >= 2 ? 'text-blue-600' : ''}>KYC Upload</span>
            <span className={kycStep >= 3 ? 'text-blue-600' : ''}>Verification</span>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {kycStep === 1 && 'Create Your Account'}
              {kycStep === 2 && 'Upload KYC Documents'}
              {kycStep === 3 && 'Verification Complete'}
            </CardTitle>
            <CardDescription>
              {kycStep === 1 && 'Register as a vendor or government authority'}
              {kycStep === 2 && 'Upload required documents for verification'}
              {kycStep === 3 && 'Your account is being verified'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {kycStep === 1 && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Register As</Label>
                  <RadioGroup 
                    value={formData.role} 
                    onValueChange={(value: any) => handleChange('role', value)}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="vendor" id="reg-vendor" />
                      <Label htmlFor="reg-vendor" className="font-normal">Vendor / Contractor</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="government" id="reg-government" />
                      <Label htmlFor="reg-government" className="font-normal">Government Authority</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name / Contact Person</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">
                    {formData.role === 'vendor' ? 'Company Name' : 'Department Name'}
                  </Label>
                  <Input
                    id="company"
                    placeholder={formData.role === 'vendor' ? 'ABC Pvt Ltd' : 'Ministry of...'}
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="gst">GST Number</Label>
                    <Input
                      id="gst"
                      placeholder="22AAAAA0000A1Z5"
                      value={formData.gst}
                      onChange={(e) => handleChange('gst', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pan">PAN Number</Label>
                    <Input
                      id="pan"
                      placeholder="ABCDE1234F"
                      value={formData.pan}
                      onChange={(e) => handleChange('pan', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox 
                    id="terms" 
                    checked={agreedToTerms}
                    onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                  />
                  <Label htmlFor="terms" className="text-sm font-normal leading-relaxed">
                    I agree to the Terms and Conditions, Privacy Policy, and confirm that all information provided is accurate.
                  </Label>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    'Continue to KYC Verification'
                  )}
                </Button>

                <div className="text-center text-sm text-muted-foreground">
                  Already have an account?{' '}
                  <Link to="/login" className="text-blue-600 hover:underline">
                    Sign in here
                  </Link>
                </div>
              </form>
            )}

            {kycStep === 2 && (
              <div className="space-y-4">
                <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                  <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-sm font-medium mb-1">Upload Company Registration Certificate</p>
                  <p className="text-xs text-muted-foreground">PDF, JPG or PNG (Max 5MB)</p>
                  <Button variant="outline" className="mt-4">Select File</Button>
                </div>

                <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                  <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-sm font-medium mb-1">Upload GST Certificate</p>
                  <p className="text-xs text-muted-foreground">PDF, JPG or PNG (Max 5MB)</p>
                  <Button variant="outline" className="mt-4">Select File</Button>
                </div>

                <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                  <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-sm font-medium mb-1">Upload PAN Card</p>
                  <p className="text-xs text-muted-foreground">PDF, JPG or PNG (Max 5MB)</p>
                  <Button variant="outline" className="mt-4">Select File</Button>
                </div>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  Auto-submitting for demo purposes...
                </p>
              </div>
            )}

            {kycStep === 3 && (
              <div className="text-center py-8">
                <div className="flex justify-center mb-4">
                  <CheckCircle2 className="h-16 w-16 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Verification Submitted!</h3>
                <p className="text-muted-foreground mb-4">
                  Your documents are being verified. This usually takes 24-48 hours.
                </p>
                <p className="text-sm text-muted-foreground">
                  Redirecting to dashboard...
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
