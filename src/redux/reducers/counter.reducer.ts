
interface action {
  type: string;
  payload?: number
}

const counterReducer = (state: number = 0, action: action): number => {
  switch (action.type) {
    case "INCREASE":
      return state + 1;
    case "DECREASE":
      return state - 1;
    case "RESET":
      return 0;
    default:
      return state;
  }
};

export default counterReducer;
