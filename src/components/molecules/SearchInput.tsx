import PrimaryButton from "../atoms/button/PrimaryButton";
import Input from "../atoms/input/Input";
import { memo } from "react";

const SearchInput = memo(() => {
    console.log("SearchInput");
    return (
        <div className="flex flex-row">
            <div>
                <Input placeholder="検索条件を入力" className="bg-white rounded-xl border border-gray-300 px-4 py-2"/>
            </div>
            <div className="pl-4">
                <PrimaryButton>検索</PrimaryButton>
            </div>
        </div>
    );
});

export default SearchInput;
