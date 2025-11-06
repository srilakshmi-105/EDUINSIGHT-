import { Button } from "@/components/ui/button";

interface FriendButtonProps {
  isFriend: boolean;
  onAdd: () => void;
  onRemove: () => void;
}

const FriendButton = ({ isFriend, onAdd, onRemove }: FriendButtonProps) => {
  return isFriend ? (
    <Button size="sm" variant="outline" onClick={onRemove}>Remove Friend</Button>
  ) : (
    <Button size="sm" onClick={onAdd}>Add Friend</Button>
  );
};

export default FriendButton;
