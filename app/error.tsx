'use client';

interface Props {
  error: Error;
  reset: () => void;
}

const ErrorPage = ({error, reset}: Props) => {
  return (
    <div role='alert' className='alert alert-error' onClick={() => reset()}>Unexpected error has occurred.</div>
  )
}

export default ErrorPage