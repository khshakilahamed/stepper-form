import { IProject } from "@/types/invoice";

const CalculationBreakdown = ({ projects }: { projects: IProject[] }) => {
  const totalAmount = projects.reduce((sum: number, project: IProject) => {
    return sum + (project?.amount || 0);
  }, 0);
  return (
    <div className="p-4 rounded-lg border border-primary/20 bg-primary/10">
      <h2 className="text-primary/75">Calculation Breakdown</h2>
      <div className="flex justify-between w-full">
        <p>Subtotal:</p>
        <p>${totalAmount?.toFixed(2) || 0.0}</p>
      </div>
      <p className="h-px bg-primary/15 text-primary my-2" />
      <div className="flex justify-between w-full">
        <p>Total:</p>
        <p>${totalAmount?.toFixed(2) || 0.0}</p>
      </div>
    </div>
  );
};

export default CalculationBreakdown;
