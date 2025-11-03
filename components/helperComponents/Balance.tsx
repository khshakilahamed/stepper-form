import { Button } from "../ui/button";
import { ChevronDown } from "lucide-react";

const Balance = () => {
  return (
    <div className="border p-3 rounded-t-lg bg-gray-100">
      <div className="flex flex-wrap justify-between">
        <div className="flex flex-wrap gap-2 items-center">
          <Button className="bg-green-700">Send invoice</Button>
          <Button variant={"outline"}>Copy invoice link</Button>
          <Button variant={"outline"}>Edit invoice</Button>
          <Button variant={"outline"}>
            Actions <ChevronDown />
          </Button>
        </div>
        <div className="flex items-center flex-wrap gap-2">
          <h3 className="font-medium">Balance: $2252.50</h3>
          <Button variant={"outline"}>Record payment</Button>
        </div>
      </div>
    </div>
  );
};

export default Balance;
