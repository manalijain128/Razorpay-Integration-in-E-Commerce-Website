const PaymentFailed = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center">
        <div className="text-6xl mb-4">❌</div>

        <h1 className="text-3xl font-bold text-red-600 mb-4">
          Payment Failed
        </h1>

        <p className="text-gray-600">
          Your transaction could not be completed.
        </p>
      </div>
    </div>
  );
};

export default PaymentFailed;