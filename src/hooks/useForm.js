import { useCallback, useState } from 'react';

export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const updateField = useCallback((field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }, []);

  const handleSubmit = useCallback(
    async (onValid) => {
      const nextErrors = validate(values);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) {
        setStatus('invalid');
        return null;
      }
      setStatus('submitting');
      const result = await onValid(values);
      setStatus('success');
      return result;
    },
    [validate, values]
  );

  return { values, errors, status, setStatus, updateField, handleSubmit };
}
